"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { PROJECTS, SITE } from "@/lib/site";
import CoverArt from "@/components/Covers";

export default function Work() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from("[data-head] > *", {
        yPercent: 100,
        opacity: 0,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.1,
        scrollTrigger: { trigger: "[data-head]", start: "top 85%" },
      });

      const mm = gsap.matchMedia();
      // Desktop: pin the section and move the strip sideways as you scroll
      mm.add("(min-width: 768px) and (min-height: 560px)", () => {
        const strip = root.current!.querySelector<HTMLElement>("[data-strip]")!;
        const distance = () => strip.scrollWidth - window.innerWidth;
        const move = gsap.to(strip, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: "[data-pin]",
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        // Each cover slides inside its frame for a parallax feel
        gsap.utils.toArray<HTMLElement>("[data-cover]").forEach((c) => {
          gsap.fromTo(
            c,
            { xPercent: -5 },
            { xPercent: 5, ease: "none", scrollTrigger: { trigger: c.parentElement, containerAnimation: move, start: "left right", end: "right left", scrub: true } },
          );
        });
        gsap.to("[data-count-bar]", { scaleX: 1, ease: "none", scrollTrigger: { trigger: "[data-pin]", start: "top top", end: () => `+=${distance()}`, scrub: true } });
      });
      // Mobile: cards simply rise in
      mm.add("(max-width: 767px), (max-height: 559px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-card]").forEach((c) =>
          gsap.from(c, { y: 80, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: c, start: "top 90%" } }),
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" aria-label="Selected work" className="pt-28 sm:pt-40">
      <div data-head className="flex flex-wrap items-end justify-between gap-6 overflow-hidden px-5 pb-10 sm:px-10 sm:pb-14">
        <h2 className="font-display text-[16vw] font-semibold uppercase leading-[0.85] tracking-[-0.04em] sm:text-[10vw]">
          Selected <span className="font-serif font-normal normal-case italic text-ember">work</span>
        </h2>
        <p className="max-w-[max(320px,16.67vw)] text-[clamp(14px,0.729vw,20px)] leading-[1.6] text-muted">
          Concept projects and explorations while full case studies are in progress. Scroll to browse
          <span className="ml-1 font-mono text-fg">({String(PROJECTS.length).padStart(2, "0")})</span>
        </p>
      </div>

      <div data-pin className="relative pin:flex pin:h-[100svh] pin:items-center pin:overflow-hidden">
        <div data-strip className="flex flex-col gap-16 px-5 pin:w-max pin:flex-row pin:gap-[4vw] pin:px-10">
          {PROJECTS.map((p, i) => (
            <article key={p.title} data-card className="group pin:w-[min(64vw,110svh)] lg:pin:w-[min(56vw,110svh)]">
              <div data-cursor="Concept" className="relative aspect-[4/3] overflow-hidden rounded-[18px] pin:aspect-auto pin:h-[62svh]">
                <div data-cover className="absolute inset-0 transition-transform pin:inset-[-2%_-7%] duration-[1.2s] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.04]">
                  <CoverArt cover={p.cover} />
                </div>
                <span className="absolute left-4 top-4 rounded-full bg-bg/70 px-3 py-1 font-mono text-[clamp(10px,0.521vw,14px)] uppercase tracking-[0.16em] text-fg backdrop-blur">
                  Concept · {p.year}
                </span>
              </div>
              <div className="mt-5 flex flex-col items-start justify-between gap-4 sm:flex-row sm:gap-6">
                <div>
                  <p className="font-mono text-[clamp(11px,0.573vw,16px)] uppercase tracking-[0.16em] text-muted">
                    {String(i + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")} — {p.kind}
                  </p>
                  <h3 className="mt-2 font-display text-[44px] font-semibold uppercase leading-none tracking-[-0.03em] sm:text-[64px]">
                    {p.title}
                    <span className="inline-block translate-x-0 text-ember opacity-0 transition-all duration-500 group-hover:translate-x-3 group-hover:opacity-100">↗</span>
                  </h3>
                </div>
                <div className="max-w-[max(320px,16.67vw)] pt-1">
                  <p className="text-[clamp(14px,0.729vw,20px)] leading-[1.6] text-fg/75">{p.summary}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <li key={t} className="rounded-full border border-line px-3 py-1 text-[clamp(12px,0.625vw,17px)] text-muted">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}

          {/* Closing card */}
          <a
            href={`mailto:${SITE.email}`}
            data-cursor="Say hi"
            className="group flex aspect-[4/3] flex-col justify-between rounded-[18px] bg-ember p-8 text-bg pin:aspect-auto pin:h-[62svh] pin:w-[34vw] pin:self-start"
          >
            <span className="font-mono text-[clamp(11px,0.573vw,16px)] uppercase tracking-[0.16em]">Next project</span>
            <span className="font-display text-[44px] font-semibold uppercase leading-[0.9] tracking-[-0.03em] sm:text-[4.6vw]">
              Could be <span className="font-serif font-normal normal-case italic">yours.</span>
            </span>
            <span className="flex items-center justify-between text-[clamp(15px,0.781vw,22px)] font-medium">
              Start a conversation
              <span className="grid h-14 w-14 place-items-center rounded-full bg-bg text-[clamp(22px,1.146vw,32px)] text-ember transition-transform duration-500 group-hover:rotate-45">↗</span>
            </span>
          </a>
        </div>

        <div className="absolute inset-x-10 bottom-8 hidden h-px bg-line pin:block">
          <div data-count-bar className="h-full origin-left scale-x-0 bg-fg" />
        </div>
      </div>
    </section>
  );
}
