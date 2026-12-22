"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { PACKAGES } from "@/lib/site";

export default function Packages() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from("[data-head]", { y: 50, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: "[data-head]", start: "top 88%" } });
      gsap.from("[data-card]", { y: 80, opacity: 0, duration: 1.1, ease: "power3.out", stagger: 0.12, scrollTrigger: { trigger: "[data-cards]", start: "top 85%" } });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="packages" aria-label="Packages" className="flex min-h-[100svh] flex-col justify-center border-t border-line px-5 py-16 sm:px-10 sm:py-20 lg:py-12 2xl:py-20">
      <div className="mx-auto w-full max-w-[1400px]">
        <div data-head className="mb-10 flex flex-wrap items-end justify-between gap-4 sm:mb-12">
          <h2 className="font-display text-[clamp(44px,6vw,110px)] font-semibold leading-[0.9] tracking-[-0.04em]">
            What I <span className="font-serif font-normal italic text-accent">build</span>
          </h2>
          <p className="max-w-[380px] text-[clamp(15px,0.83vw,19px)] leading-[1.6] text-muted">
            Pick a starting point. You get a clear price before any work starts, so there are no surprises.
          </p>
        </div>

        <ul data-cards className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {PACKAGES.map((p) => (
            <li
              key={p.name}
              data-card
              className={`flex flex-col rounded-[22px] p-7 sm:p-9 ${p.featured ? "bg-fg text-bg" : "border border-line bg-bg-2"}`}
            >
              {p.featured && (
                <span className="mb-5 self-start rounded-full bg-signal px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-fg">Most popular</span>
              )}
              <h3 className="font-display text-[clamp(28px,2vw,38px)] font-semibold tracking-[-0.02em]">{p.name}</h3>
              <p className={`mt-2 text-[15px] leading-[1.5] ${p.featured ? "text-bg/65" : "text-muted"}`}>{p.for}</p>

              <p className="mt-8 font-display text-[clamp(26px,1.8vw,34px)] font-medium tracking-[-0.02em]">{p.price || "Get a quote"}</p>
              <p className={`mt-1 font-mono text-[12px] uppercase tracking-[0.14em] ${p.featured ? "text-bg/60" : "text-muted"}`}>Ready in {p.time}</p>

              <ul className={`mt-8 space-y-3 border-t pt-6 text-[16px] ${p.featured ? "border-bg/15" : "border-line"}`}>
                {p.items.map((it) => (
                  <li key={it} className="flex gap-3">
                    <span className={p.featured ? "text-signal" : "text-fg"} aria-hidden="true">
                      ✓
                    </span>
                    {it}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-10 flex h-12 items-center justify-center gap-2 rounded-full font-semibold transition-colors ${
                  p.featured ? "bg-bg text-fg hover:bg-signal hover:text-fg" : "border border-fg/25 hover:border-accent hover:bg-accent hover:text-bg"
                }`}
              >
                Get started <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
