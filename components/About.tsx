"use client";

import { useEffect, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { SITE } from "@/lib/site";

/** "SK" drawn as a field of dots that scatter from the pointer and spring back. */
function DotPortrait() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio, 2);
    type Dot = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; c: string };
    let dots: Dot[] = [];
    let w = 0;
    let h = 0;

    const build = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      // Sample the monogram from an offscreen canvas
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const o = off.getContext("2d")!;
      o.fillStyle = "#000";
      o.textAlign = "center";
      o.textBaseline = "middle";
      const family = getComputedStyle(document.documentElement).getPropertyValue("--ff-display").trim() || "sans-serif";
      o.font = `600 ${Math.min(w * 0.62, h * 0.8)}px ${family}`;
      o.fillText("SK", w / 2, h / 2 + h * 0.04);
      const data = o.getImageData(0, 0, w, h).data;
      const gap = Math.max(7, Math.round(w / 70));
      dots = [];
      for (let y = 0; y < h; y += gap)
        for (let x = 0; x < w; x += gap) {
          const inside = data[(y * w + x) * 4 + 3] > 128;
          if (!inside && Math.random() > 0.035) continue;
          dots.push({ hx: x, hy: y, x, y, vx: 0, vy: 0, c: inside ? (Math.random() > 0.88 ? "#ff4d1f" : "#ede9e2") : "#3a3a40" });
        }
    };

    let mx = -9999;
    let my = -9999;
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    };
    const leave = () => {
      mx = my = -9999;
    };
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);

    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    let raf = 0;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const R = Math.max(70, w * 0.16);
      for (const d of dots) {
        const dx = d.x - mx;
        const dy = d.y - my;
        const dist = Math.hypot(dx, dy);
        if (dist < R) {
          const f = (1 - dist / R) * 6;
          d.vx += (dx / (dist || 1)) * f;
          d.vy += (dy / (dist || 1)) * f;
        }
        d.vx += (d.hx - d.x) * 0.06;
        d.vy += (d.hy - d.y) * 0.06;
        d.vx *= 0.8;
        d.vy *= 0.8;
        d.x += d.vx;
        d.y += d.vy;
        ctx.fillStyle = d.c;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.c === "#3a3a40" ? 1.2 : 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    document.fonts.ready.then(() => {
      build();
      raf = requestAnimationFrame(frame);
    });
    const ro = new ResizeObserver(() => build());
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={ref} className="h-full w-full touch-none" aria-label="Interactive SK monogram made of dots" role="img" />;
}

const FACTS = [
  { k: "Background", v: "Developer by training" },
  { k: "Focus", v: "UX, interfaces & systems" },
  { k: "Superpower", v: "I design it, then I build it" },
  { k: "Status", v: "Open to freelance & full-time" },
];

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from("[data-line]", {
        yPercent: 100,
        opacity: 0,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: "[data-copy]", start: "top 80%" },
      });
      gsap.from("[data-fact]", {
        x: -30,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: "[data-facts]", start: "top 88%" },
      });
      gsap.fromTo("[data-portrait]", { clipPath: "inset(30% 30% 30% 30% round 24px)" }, {
        clipPath: "inset(0% 0% 0% 0% round 24px)",
        ease: "none",
        scrollTrigger: { trigger: "[data-portrait]", start: "top 95%", end: "top 35%", scrub: true },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" aria-label="About" className="grid gap-12 px-5 py-28 sm:px-10 sm:py-40 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
      <div data-portrait className="relative aspect-square overflow-hidden rounded-[24px] bg-bg-2">
        <DotPortrait />
        <span className="pointer-events-none absolute bottom-4 left-4 font-mono text-[clamp(10px,0.521vw,14px)] uppercase tracking-[0.16em] text-muted">Move your cursor ↗</span>
      </div>

      <div className="flex flex-col justify-between gap-12">
        <div data-copy>
          <p className="mb-8 font-mono text-[clamp(11px,0.573vw,16px)] uppercase tracking-[0.18em] text-muted">( About )</p>
          <h2 className="overflow-hidden font-display text-[11vw] font-semibold uppercase leading-[0.9] tracking-[-0.04em] sm:text-[6vw] lg:text-[4.6vw]">
            <span data-line className="block">Two disciplines,</span>
            <span data-line className="block">
              <span className="font-serif font-normal normal-case italic text-mint">one</span> obsession.
            </span>
          </h2>
          <div className="mt-8 max-w-[max(560px,29.17vw)] space-y-5 overflow-hidden text-[clamp(16px,0.833vw,23px)] leading-[1.7] text-fg/75 sm:text-[clamp(17px,0.885vw,25px)]">
            <p data-line>
              I&apos;m {SITE.first}. I spent two years doing both design and development at once before taking the leap, and I&apos;m still taking it.
            </p>
            <p data-line>
              Developing taught me constraints. Art taught me instinct. UX is where I stopped choosing between them and started using the tension to find better answers.
            </p>
          </div>
        </div>

        <dl data-facts className="grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2">
          {FACTS.map((f) => (
            <div key={f.k} data-fact className="flex flex-col gap-1.5">
              <dt className="flex items-center gap-2 font-mono text-[clamp(11px,0.573vw,16px)] uppercase tracking-[0.16em] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
                {f.k}
              </dt>
              <dd className="font-display text-[clamp(20px,1.042vw,29px)] font-medium tracking-[-0.01em]">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
