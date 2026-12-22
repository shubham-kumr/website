"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { PROCESS } from "@/lib/site";

export default function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from("[data-step]", { y: 60, opacity: 0, duration: 1.1, ease: "power3.out", stagger: 0.12, scrollTrigger: { trigger: root.current, start: "top 75%" } });
      gsap.from("[data-track]", { scaleX: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top 75%", end: "center center", scrub: true } });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="process" aria-label="How it works" className="flex min-h-[100svh] flex-col justify-center border-t border-line px-5 py-16 sm:px-10 sm:py-20 lg:py-12 2xl:py-20">
      <div className="mx-auto w-full max-w-[1400px]">
        <h2 className="mb-14 font-display text-[clamp(44px,6vw,110px)] font-semibold leading-[0.9] tracking-[-0.04em] sm:mb-20">
          How it <span className="font-serif font-normal italic text-accent">works</span>
        </h2>

        <div className="relative">
          <div data-track className="absolute inset-x-0 top-[7px] hidden h-px origin-left bg-line md:block" aria-hidden="true" />
          <ol className="grid gap-12 md:grid-cols-3 md:gap-10">
            {PROCESS.map((p, i) => (
              <li key={p.step} data-step className="relative">
                <span className="relative mb-8 hidden h-[15px] w-[15px] rounded-full border-2 border-accent bg-bg md:block" aria-hidden="true" />
                <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted">Step 0{i + 1}</p>
                <h3 className="mt-3 font-display text-[clamp(30px,2.4vw,44px)] font-semibold tracking-[-0.02em]">{p.step}</h3>
                <p className="mt-4 max-w-[400px] text-[clamp(16px,0.94vw,19px)] leading-[1.6] text-fg/75">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
