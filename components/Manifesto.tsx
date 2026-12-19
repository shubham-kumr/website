"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MANIFESTO } from "@/lib/site";

// Words that get the serif italic treatment
const ACCENT = new Set(["obsession.", "obvious,", "myself,"]);

export default function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        "[data-w]",
        { opacity: 0.12 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: "[data-text]", start: "top 80%", end: "bottom 45%", scrub: true },
        },
      );
      gsap.from("[data-badge]", {
        rotate: -120,
        scale: 0.4,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "center center", scrub: true },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="Introduction" className="relative px-5 py-24 sm:px-10 sm:py-[min(12rem,18svh)]">
      <div className="mb-10 flex items-center gap-4 font-mono text-[clamp(11px,0.573vw,16px)] uppercase tracking-[0.18em] text-muted">
        <span className="h-px w-10 bg-muted" />
        About me, briefly
      </div>

      <p data-text className="max-w-[min(1200px,92vw)] font-display text-[9vw] font-medium leading-[1.02] tracking-[-0.03em] sm:text-[min(5.4vw,9.5svh)] 2xl:max-w-[86vw]">
        {MANIFESTO.split(" ").map((w, i) => (
          <span key={i} data-w className={`inline-block ${ACCENT.has(w) ? "font-serif font-normal italic text-ember" : ""}`}>
            {w}&nbsp;
          </span>
        ))}
      </p>

      {/* Rotating badge */}
      <div data-badge className="absolute right-6 top-24 hidden h-36 w-36 sm:right-12 md:block lg:h-44 lg:w-44">
        <svg viewBox="0 0 200 200" className="h-full w-full animate-[spin_18s_linear_infinite]" aria-hidden="true">
          <defs>
            <path id="badge-circle" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1 -156 0" />
          </defs>
          <text className="fill-fg font-mono text-[15px] uppercase tracking-[0.34em]">
            <textPath href="#badge-circle">Design ✺ Code ✺ Motion ✺ Repeat ✺ </textPath>
          </text>
        </svg>
        <span className="absolute inset-0 m-auto grid h-14 w-14 place-items-center rounded-full bg-ember font-serif text-[30px] italic text-bg">✦</span>
      </div>
    </section>
  );
}
