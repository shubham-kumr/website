"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { PROCESS } from "@/lib/site";

export default function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack]");
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        gsap.to(card.firstElementChild, {
          scale: 0.9 - (cards.length - i) * 0.015,
          filter: "brightness(0.45)",
          rotate: i % 2 ? 1.5 : -1.5,
          ease: "none",
          scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 15%", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="Process" className="px-4 pb-24 sm:px-10">
      <div className="mb-12 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted sm:mb-16">
        <span className="h-px w-10 bg-muted" />
        How I work — 4 steps
      </div>

      {PROCESS.map((p, i) => (
        <div key={p.step} data-stack className="sticky h-[78svh] pb-6" style={{ top: `calc(10svh + ${i * 22}px)` }}>
          <div
            className="flex h-full origin-top flex-col justify-between overflow-hidden rounded-[24px] p-6 will-change-transform sm:p-12"
            style={{ background: p.color, color: p.ink }}
          >
            <div className="flex items-start justify-between font-mono text-[12px] uppercase tracking-[0.16em]">
              <span>Step 0{i + 1}</span>
              <span>0{i + 1} / 0{PROCESS.length}</span>
            </div>
            <div className="grid items-end gap-8 md:grid-cols-[1.3fr_1fr]">
              <h3 className="font-display text-[19vw] font-semibold uppercase leading-[0.8] tracking-[-0.05em] md:text-[12vw]">{p.step}</h3>
              <p className="max-w-[420px] text-[18px] font-medium leading-[1.45] sm:text-[22px]">{p.text}</p>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
