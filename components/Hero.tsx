"use client";

import { useRef } from "react";
import { gsap, useGSAP, onIntro, reduced } from "@/lib/gsap";
import { SITE } from "@/lib/site";
import Scramble from "@/components/Scramble";
import { PrimaryButton, SecondaryButton } from "@/components/Buttons";

/*
 * Landing section: pure black like the footer, with a grid that only shows
 * inside a soft spotlight around the cursor. The grid cell under the cursor
 * lights up orange. On touch screens the spotlight drifts on its own.
 */

const CELL = 72; // grid size in px

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const light = useRef<HTMLDivElement>(null);
  const cell = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ paused: true });
      tl.from("[data-line] > span", { yPercent: 110, duration: 1.2, ease: "expo.out", stagger: 0.09, immediateRender: true })
        .from("[data-fade]", { opacity: 0, y: 20, duration: 1, ease: "power3.out", stagger: 0.08, immediateRender: true }, 0.35)
        .from(light.current, { opacity: 0, duration: 1.6, ease: "power2.out", immediateRender: true }, 0);
      const off = onIntro(() => tl.play());

      // The headline drifts up and fades as the page moves on
      gsap.to("[data-headline]", {
        yPercent: -12,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });

      const el = light.current!;
      const r = root.current!.getBoundingClientRect();
      const cta = root.current!.querySelector("[data-cta]")!.getBoundingClientRect();
      const home = { x: cta.left - r.left + cta.width / 2, y: cta.top - r.top + cta.height / 2 };
      gsap.set(el, { "--x": `${home.x}px`, "--y": `${home.y}px` });

      if (reduced()) return off;

      // Touch screens: no cursor, so the spotlight wanders slowly by itself
      if (!window.matchMedia("(pointer: fine)").matches) {
        const drift = gsap.timeline({ repeat: -1, yoyo: true, defaults: { duration: 6, ease: "sine.inOut" } });
        drift
          .to(el, { "--x": `${r.width * 0.25}px`, "--y": `${home.y - 160}px` })
          .to(el, { "--x": `${r.width * 0.75}px`, "--y": `${home.y + 40}px` });
        return () => {
          off();
          drift.kill();
        };
      }

      // Fine pointers: the spotlight eases after the cursor, the lit cell snaps to the grid
      const x = gsap.quickTo(el, "--x", { duration: 0.6, ease: "power3.out" });
      const y = gsap.quickTo(el, "--y", { duration: 0.6, ease: "power3.out" });
      const cx = gsap.quickTo(cell.current, "x", { duration: 0.25, ease: "power2.out" });
      const cy = gsap.quickTo(cell.current, "y", { duration: 0.25, ease: "power2.out" });
      const move = (e: PointerEvent) => {
        const b = root.current!.getBoundingClientRect();
        const px = e.clientX - b.left;
        const py = e.clientY - b.top;
        x(px);
        y(py);
        cx(Math.floor(px / CELL) * CELL);
        cy(Math.floor(py / CELL) * CELL);
        gsap.to(cell.current, { opacity: 1, duration: 0.3, overwrite: "auto" });
      };
      // When the cursor leaves, the spotlight drifts back to the call to action
      const leave = () => {
        gsap.to(cell.current, { opacity: 0, duration: 0.4, overwrite: "auto" });
        x(home.x);
        y(home.y);
      };
      const host = root.current!;
      host.addEventListener("pointermove", move);
      host.addEventListener("pointerleave", leave);
      return () => {
        off();
        host.removeEventListener("pointermove", move);
        host.removeEventListener("pointerleave", leave);
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="font-footer relative flex min-h-[100svh] flex-col overflow-hidden bg-bg-deep px-5 pb-6 pt-24 sm:px-10 sm:pb-8">
      {/* Spotlight: warm glow plus grid lines, both masked to a circle around --x/--y */}
      <div
        ref={light}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle 260px at var(--x) var(--y), rgba(16,185,129,0.14), transparent 70%),
            linear-gradient(to right, rgba(250,250,250,0.18) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(250,250,250,0.18) 1px, transparent 1px)`,
          backgroundSize: `100% 100%, ${CELL}px ${CELL}px, ${CELL}px ${CELL}px`,
          maskImage: "radial-gradient(circle 320px at var(--x) var(--y), #000 0%, rgba(0,0,0,0.35) 45%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(circle 320px at var(--x) var(--y), #000 0%, rgba(0,0,0,0.35) 45%, transparent 100%)",
        }}
      />
      {/* The cell under the cursor */}
      <div
        ref={cell}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 border border-accent/60 bg-accent/15 opacity-0"
        style={{ width: CELL + 1, height: CELL + 1 }}
      />

      {/* Centre: offer, then the call to action as the focal point */}
      <div data-headline className="relative z-10 flex flex-1 flex-col items-center justify-center py-10 text-center">
        <p data-fade className="flex items-center gap-2 rounded-full border border-fg/15 bg-fg/[0.04] px-4 py-2 text-[14px] text-fg/80 backdrop-blur-sm">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          Available for new projects
        </p>

        <h1 className="mt-8 text-[clamp(40px,7.2vw,136px)] font-medium leading-[0.98] tracking-[-0.04em]">
          <span data-line className="block overflow-hidden pb-[0.04em]">
            <span className="block">Websites that bring<span className="max-sm:hidden"> you</span></span>
          </span>
          <span data-line className="block overflow-hidden pb-[0.1em]">
            <span className="block">
              <span className="sm:hidden">you </span>more <span className="text-accent"><Scramble words={["customers.", "bookings.", "sales."]} className="text-left" /></span>
            </span>
          </span>
        </h1>

        <p data-fade className="mt-6 max-w-[620px] text-[clamp(16px,1.05vw,20px)] leading-[1.55] text-fg/65">
          I&rsquo;m {SITE.first}, a {SITE.role.toLowerCase()}. I design and build fast, good-looking websites for small businesses and startups.
        </p>

        <div data-fade className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
          <div data-cta className="cta-halo">
            <PrimaryButton href="#contact" text="Start your project" size="lg" />
          </div>
          <SecondaryButton href="#work" text="See my work" />
        </div>

        <ul data-fade className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[14px] text-muted">
          {["Free first call", "Clear price upfront", "No obligation"].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-accent" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m3 8.5 3 3 7-7" />
              </svg>
              {t}
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom details */}
      <div data-fade className="relative z-10 flex items-end justify-between gap-6 text-[14px] text-muted">
        <p className="hidden sm:block">Websites for small businesses &amp; startups</p>
        <a href="#work" className="flex items-center gap-2 transition-colors hover:text-fg max-sm:mx-auto">
          Scroll <span aria-hidden="true">↓</span>
        </a>
        <p className="hidden sm:block">Based in {SITE.location}</p>
      </div>
    </section>
  );
}
