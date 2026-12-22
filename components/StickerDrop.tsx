"use client";

import { useEffect, useRef, useState } from "react";
import type { Body, Constraint } from "matter-js";
import { reduced } from "@/lib/gsap";
import { FACE_COLORS, LINES, STICKERS } from "@/lib/stickers";

/*
 * Stickers and small talking faces that fall into the footer and pile up on
 * its bottom edge. Drag or throw any of them; the faces watch the pointer.
 * Purely decorative, so it is hidden from screen readers. Physics: matter-js,
 * loaded only once the footer is on screen.
 */

// Every sticker and face appears once, so no colour repeats
const MAX = STICKERS.length + FACE_COLORS.length;
const STEP = 1000 / 60;
const TAU = Math.PI * 2;

/** A closed outline in a 100×100 box from a radius function. */
function outline(radius: (a: number) => number) {
  const points = Array.from({ length: 96 }, (_, i) => {
    const a = (i / 96) * TAU;
    const r = radius(a);
    return `${(50 + r * Math.cos(a)).toFixed(1)} ${(50 + r * Math.sin(a)).toFixed(1)}`;
  });
  return `M${points.join("L")}Z`;
}
const superellipse = (n: number, r: number) => (a: number) => r / (Math.abs(Math.cos(a)) ** n + Math.abs(Math.sin(a)) ** n) ** (1 / n);

const FACES = [
  outline(() => 40), // circle
  outline(superellipse(5, 37)), // soft square
  outline((a) => 38 * (1 + 0.13 * Math.cos(4 * a + Math.PI))), // clover
  outline((a) => 38 * (1 + 0.1 * Math.cos(3 * a - Math.PI / 2))), // soft triangle
  outline((a) => 39 * (1 + 0.055 * Math.cos(9 * a))), // cookie
  outline(superellipse(1.35, 43)), // diamond
];

type Item = { face: number; color: string } | { sticker: number };
// Every fourth one is a face
const ITEMS: Item[] = Array.from({ length: MAX }, (_, i) =>
  i % 4 === 1 ? { face: ((i - 1) / 4) % FACES.length, color: FACE_COLORS[(i - 1) / 4] } : { sticker: i - Math.floor((i + 2) / 4) },
);
const isFace = (i: number) => "face" in ITEMS[i];

/** Sticker size and count for the stage's width: up to about one and a half rows. */
const measure = (el: HTMLElement) => {
  const size = el.clientWidth < 640 ? 44 : el.clientWidth < 1600 ? 52 : 64;
  return { size, count: Math.min(MAX, Math.round((el.clientWidth * 1.7) / size)) };
};

const pick = (list: string[]) => list[Math.floor(Math.random() * list.length)];

export default function StickerDrop() {
  const stage = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  // How many to show and how big; unknown until the stage has been measured
  const [pile, setPile] = useState<{ count: number; size: number } | null>(null);

  // Wait until the footer is really on screen (it may sit fixed under the page)
  useEffect(() => {
    const el = stage.current!;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setPile(measure(el));
      },
      { rootMargin: "0px 0px -40% 0px" },
    );
    io.observe(el.closest("#contact") ?? el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!pile) return;
    const { count, size } = pile;
    const el = stage.current!;
    const say = bubble.current!;
    const nodes = Array.from(el.querySelectorAll<HTMLElement>("[data-item]"));
    const eyes = nodes.map((n) => n.querySelector<SVGGElement>("[data-eyes]"));
    const still = reduced();
    let disposed = false;
    let cleanup = () => {};

    import("matter-js").then(({ default: M }) => {
      if (disposed) return;
      const engine = M.Engine.create({ positionIterations: 10, velocityIterations: 8 });
      const world = engine.world;
      let w = el.clientWidth;
      let h = el.clientHeight;

      // Floor and side walls, thick enough that a hard throw cannot pass through
      const T = 400;
      const fixed = { isStatic: true, friction: 0.6 };
      const floor = M.Bodies.rectangle(w / 2, h + T / 2, 8000, T, fixed);
      const left = M.Bodies.rectangle(-T / 2, h / 2, T, 12000, fixed);
      const right = M.Bodies.rectangle(w + T / 2, h / 2, T, 12000, fixed);
      M.Composite.add(world, [floor, left, right]);

      // One landing slot each, in random order, so the pile covers the whole width evenly
      const slots = nodes.map((_, i) => i);
      for (let i = slots.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [slots[i], slots[j]] = [slots[j], slots[i]];
      }

      const bodies: Body[] = nodes.map((_, i) => {
        const x = size / 2 + ((slots[i] + Math.random()) / count) * (w - size);
        const opts = { restitution: 0.25, friction: 0.4, frictionAir: 0.012, angle: (Math.random() - 0.5) * 2 };
        return isFace(i)
          ? M.Bodies.circle(x, -size, size * 0.41, { ...opts, friction: 0.08 })
          : M.Bodies.rectangle(x, -size, size * 0.8, size * 0.8, { ...opts, chamfer: { radius: size * 0.16 } });
      });

      let dropped = 0;
      const dropNext = () => M.Composite.add(world, bodies[dropped++]);

      const step = () => {
        for (let i = 0; i < dropped; i++) {
          const b = bodies[i];
          // Faces roll back upright
          if (isFace(i)) {
            const lean = b.angle - Math.round(b.angle / TAU) * TAU;
            M.Body.setAngularVelocity(b, b.angularVelocity * 0.94 - lean * 0.006);
          }
          // Safety net: bring back anything that ends up outside the stage
          if (b.position.y > h + size || b.position.x < -size || b.position.x > w + size) {
            M.Body.setPosition(b, { x: Math.min(w - size, Math.max(size, b.position.x)), y: -size });
            M.Body.setVelocity(b, { x: 0, y: 0 });
          }
        }
        M.Engine.update(engine, STEP);
      };

      const paint = () => {
        for (let i = 0; i < dropped; i++) {
          const { position: p, angle } = bodies[i];
          nodes[i].style.transform = `translate(${(p.x - size / 2).toFixed(1)}px, ${(p.y - size / 2).toFixed(1)}px) rotate(${angle.toFixed(3)}rad)`;
          nodes[i].style.visibility = "visible";
        }
      };

      const resize = () => {
        if (el.clientWidth === w && el.clientHeight === h) return false;
        // A very different width needs a different pile: drop a fresh one
        const next = measure(el);
        if (next.size !== size || Math.abs(next.count - count) > count * 0.15) {
          setPile(next);
          return false;
        }
        const dy = el.clientHeight - h;
        w = el.clientWidth;
        h = el.clientHeight;
        M.Body.setPosition(floor, { x: w / 2, y: h + T / 2 });
        M.Body.setPosition(right, { x: w + T / 2, y: h / 2 });
        for (let i = 0; i < dropped; i++) {
          const b = bodies[i];
          M.Body.setPosition(b, { x: Math.min(w - size / 2, b.position.x), y: b.position.y + dy });
        }
        return true;
      };

      // Reduced motion: work out the finished pile and show it, nothing moves
      if (still) {
        const settle = (steps: number) => {
          for (let s = 0; s < steps; s++) {
            if (dropped < count && s % 6 === 0) dropNext();
            step();
          }
          paint();
        };
        settle(700);
        const ro = new ResizeObserver(() => resize() && settle(200));
        ro.observe(el);
        cleanup = () => {
          ro.disconnect();
          M.Engine.clear(engine);
        };
        return;
      }

      /* Speech: one bubble, following whichever face is talking */
      let speaker = -1;
      let typing: ReturnType<typeof setTimeout>;
      const hush = () => {
        clearTimeout(typing);
        speaker = -1;
        say.style.opacity = "0";
      };
      const speak = (i: number, text: string) => {
        hush();
        speaker = i;
        say.style.opacity = "1";
        let n = 0;
        const type = () => {
          say.textContent = text.slice(0, ++n);
          typing = setTimeout(n < text.length ? type : hush, n < text.length ? 38 : 1900);
        };
        type();
      };
      const chatter = setInterval(() => {
        if (!running || speaker >= 0 || dropped < count) return;
        const faces = nodes.map((_, i) => i).filter(isFace);
        speak(faces[Math.floor(Math.random() * faces.length)], pick(LINES.idle));
      }, 5000);

      /* Dragging */
      const pointer = { x: w / 2, y: 0 };
      let held: { id: number; link: Constraint } | null = null;
      const track = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        pointer.x = e.clientX - r.left;
        pointer.y = e.clientY - r.top;
        // Keep a held sticker inside the stage
        if (held?.id === e.pointerId) {
          held.link.pointA = { x: Math.min(w - size / 2, Math.max(size / 2, pointer.x)), y: Math.min(h - size / 2, Math.max(size / 2, pointer.y)) };
        }
      };
      const indexOf = (e: Event) => nodes.indexOf((e.target as Element).closest<HTMLElement>("[data-item]")!);
      const grab = (e: PointerEvent) => {
        const i = indexOf(e);
        if (i < 0 || held || e.button !== 0) return;
        e.preventDefault();
        track(e);
        const b = bodies[i];
        const link = M.Constraint.create({
          pointA: { ...pointer },
          bodyB: b,
          pointB: { x: pointer.x - b.position.x, y: pointer.y - b.position.y },
          length: 0,
          stiffness: 0.12,
          damping: 0.12,
        });
        held = { id: e.pointerId, link };
        M.Composite.add(world, link);
        document.documentElement.style.cursor = "grabbing";
        if (isFace(i)) speak(i, pick(LINES.grab));
      };
      const release = (e: PointerEvent) => {
        if (held?.id !== e.pointerId) return;
        const b = held.link.bodyB!;
        M.Composite.remove(world, held.link);
        held = null;
        document.documentElement.style.cursor = "";
        const speed = Math.hypot(b.velocity.x, b.velocity.y);
        if (speed > 28) M.Body.setVelocity(b, { x: (b.velocity.x / speed) * 28, y: (b.velocity.y / speed) * 28 });
      };
      const hover = (e: PointerEvent) => {
        const i = indexOf(e);
        if (i >= 0 && !held && speaker < 0 && isFace(i)) speak(i, pick(LINES.hover));
      };
      el.addEventListener("pointerdown", grab);
      el.addEventListener("pointerover", hover);
      window.addEventListener("pointermove", track, { passive: true });
      window.addEventListener("pointerup", release);
      window.addEventListener("pointercancel", release);

      /* Main loop: fixed physics steps, paused while the footer is off screen */
      const look = nodes.map(() => ({ x: 0, y: 0 }));
      let raf = 0;
      let last = 0;
      let debt = 0;
      let wait = 0;
      let running = false;
      const frame = (now: number) => {
        debt = Math.min(debt + now - last, STEP * 4);
        last = now;
        for (; debt >= STEP; debt -= STEP) {
          if (dropped < count && --wait <= 0) {
            dropNext();
            wait = 6;
          }
          step();
        }
        paint();

        for (let i = 0; i < dropped; i++) {
          const g = eyes[i];
          if (!g) continue;
          const { position: p, angle } = bodies[i];
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const d = Math.hypot(dx, dy) || 1;
          const reach = Math.min(1, d / 80) * 8;
          // Pointer direction in the face's own, possibly tilted, frame
          const a = Math.atan2(dy, dx) - angle;
          look[i].x += (Math.cos(a) * reach - look[i].x) * 0.15;
          look[i].y += (Math.sin(a) * reach - look[i].y) * 0.15;
          g.setAttribute("transform", `translate(${look[i].x.toFixed(2)} ${look[i].y.toFixed(2)})`);
        }

        if (speaker >= 0) {
          const { x, y } = bodies[speaker].position;
          const half = say.offsetWidth / 2 + 8;
          const bx = Math.min(w - half, Math.max(half, x));
          const by = Math.max(say.offsetHeight + 8, y - size * 0.62);
          say.style.transform = `translate(${bx.toFixed(1)}px, ${by.toFixed(1)}px) translate(-50%, -100%)`;
        }
        raf = requestAnimationFrame(frame);
      };
      const io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting === running) return;
        running = e.isIntersecting;
        cancelAnimationFrame(raf);
        if (running) {
          last = performance.now();
          raf = requestAnimationFrame(frame);
        }
      });
      io.observe(el.closest("#contact") ?? el);
      const ro = new ResizeObserver(() => void resize());
      ro.observe(el);

      cleanup = () => {
        cancelAnimationFrame(raf);
        clearInterval(chatter);
        hush();
        io.disconnect();
        ro.disconnect();
        el.removeEventListener("pointerdown", grab);
        el.removeEventListener("pointerover", hover);
        window.removeEventListener("pointermove", track);
        window.removeEventListener("pointerup", release);
        window.removeEventListener("pointercancel", release);
        document.documentElement.style.cursor = "";
        M.Composite.clear(world, false);
        M.Engine.clear(engine);
      };
    });

    return () => {
      disposed = true;
      cleanup();
      nodes.forEach((n) => (n.style.visibility = ""));
    };
  }, [pile]);

  return (
    <div ref={stage} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 select-none overflow-hidden">
      {pile &&
        ITEMS.slice(0, pile.count).map((item, i) => (
          <div
            key={i}
            data-item
            className="pointer-events-auto invisible absolute left-0 top-0 cursor-grab touch-none will-change-transform active:cursor-grabbing"
            style={{ width: pile.size, height: pile.size }}
          >
            {"face" in item ? <Face path={FACES[item.face]} color={item.color} delay={-(i * 0.83)} /> : <Sticker {...STICKERS[item.sticker]} />}
          </div>
        ))}
      <div
        ref={bubble}
        className="absolute left-0 top-0 whitespace-nowrap rounded-full bg-fg px-3.5 py-1.5 text-[14px] font-medium text-bg opacity-0 ring-2 ring-bg transition-opacity duration-200"
      />
    </div>
  );
}

/** Icon with a white die-cut edge and a hairline around it. */
function Sticker({ color, ink, back, line }: (typeof STICKERS)[number]) {
  return (
    <svg viewBox="-90 -1050 1140 1140" className="h-full w-full overflow-visible" strokeLinejoin="round">
      <path d={back} fill="none" stroke="#d4d4d4" strokeWidth="170" />
      <path d={back} fill="none" stroke="#fff" strokeWidth="130" />
      {/* One path per shape: as a single path, overlapping shapes would cut holes in each other */}
      {back.split(/(?=M)/).map((d, i) => (
        <path key={i} d={d} fill={color} />
      ))}
      <path d={line} fill={ink} />
    </svg>
  );
}

function Face({ path, color, delay }: { path: string; color: string; delay: number }) {
  const blink = { animationDelay: `${delay}s` };
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible" strokeLinejoin="round">
      <path d={path} fill="none" stroke="#d4d4d4" strokeWidth="15" />
      <path d={path} fill={color} stroke="#fff" strokeWidth="11.5" style={{ paintOrder: "stroke" }} />
      <g data-eyes fill="#111">
        <rect className="sticker-eye" style={blink} x="33.6" y="39" width="10.8" height="17" rx="5.4" />
        <rect className="sticker-eye" style={blink} x="55.6" y="39" width="10.8" height="17" rx="5.4" />
      </g>
    </svg>
  );
}
