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
      <div className="mb-12 flex items-center gap-4 font-mono text-[clamp(11px,0.573vw,16px)] uppercase tracking-[0.18em] text-muted sm:mb-16">
        <span className="h-px w-10 bg-muted" />
        How I work — 4 steps
      </div>

      {PROCESS.map((p, i) => (
        <div key={p.step} data-stack className="sticky h-[min(78svh,1100px)] min-h-[300px] pb-6" style={{ top: `calc(10svh + ${i * 22}px)` }}>
          <div
            className="flex h-full origin-top flex-col justify-between overflow-hidden rounded-[24px] p-6 will-change-transform sm:p-[min(3rem,5svh)] 2xl:rounded-[32px]"
            style={{ background: p.color, color: p.ink }}
          >
            <div className="flex items-start justify-between font-mono text-[clamp(12px,0.625vw,17px)] uppercase tracking-[0.16em]">
              <span>Step 0{i + 1}</span>
              <span>0{i + 1} / 0{PROCESS.length}</span>
            </div>
            <div className="grid items-end gap-8 md:grid-cols-[1.3fr_1fr]">
              <h3 className="font-display text-[min(15vw,20svh)] font-semibold uppercase leading-[0.8] tracking-[-0.05em] md:text-[min(12vw,22svh)]">{p.step}</h3>
              <p className="max-w-[max(420px,21.88vw)] text-[clamp(18px,0.938vw,26px)] font-medium leading-[1.45] sm:text-[clamp(22px,1.146vw,32px)]">{p.text}</p>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
