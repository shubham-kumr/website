"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { SERVICES } from "@/lib/site";

// A tiny generated graphic per service, shown in the cursor-following preview
const PREVIEW = [
  { bg: "#ff4d1f", glyph: "◎" },
  { bg: "#b9a6ff", glyph: "▦" },
  { bg: "#e9e3d6", glyph: "❖" },
  { bg: "#3ee0c5", glyph: "</>" },
  { bg: "#ede9e2", glyph: "∿" },
];

export default function Services() {
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const mover = useRef<{ x: (v: number) => void; y: (v: number) => void } | null>(null);

  useGSAP(
    () => {
      mover.current = {
        x: gsap.quickTo(preview.current, "x", { duration: 0.6, ease: "power3" }),
        y: gsap.quickTo(preview.current, "y", { duration: 0.6, ease: "power3" }),
      };
      gsap.utils.toArray<HTMLElement>("[data-row]").forEach((r) =>
        gsap.from(r, { y: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: r, start: "top 92%" } }),
      );
      gsap.from("[data-title] > span", {
        yPercent: 110,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: "[data-title]", start: "top 85%" },
      });
    },
    { scope: root },
  );

  const onMove = (e: React.PointerEvent) => {
    const r = root.current!.getBoundingClientRect();
    mover.current?.x(e.clientX - r.left);
    mover.current?.y(e.clientY - r.top);
  };

  return (
    <section ref={root} id="services" aria-label="Services" className="relative px-5 py-28 sm:px-10 sm:py-40" onPointerMove={onMove}>
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6 sm:mb-20">
        <h2 data-title className="flex flex-col overflow-hidden font-display text-[14vw] font-semibold uppercase leading-[0.88] tracking-[-0.04em] sm:text-[8vw]">
          <span className="block">What I</span>
          <span className="block">
            <span className="font-serif font-normal normal-case italic text-lilac">can</span> do
          </span>
        </h2>
        <p className="max-w-[max(340px,17.71vw)] text-[clamp(14px,0.729vw,20px)] leading-[1.6] text-muted">
          End to end, or exactly the part you need. Most of my work lives where design and engineering overlap.
        </p>
      </div>

      <ul onPointerLeave={() => setActive(null)}>
        {SERVICES.map((s, i) => (
          <li
            key={s.title}
            data-row
            onPointerEnter={() => setActive(i)}
            className="group relative overflow-hidden border-t border-line last:border-b"
          >
            <span className="absolute inset-0 origin-bottom scale-y-0 bg-ember transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100" />
            <div className="relative grid grid-cols-[48px_1fr] items-center gap-x-4 gap-y-2 py-7 transition-colors duration-500 group-hover:text-bg sm:grid-cols-[90px_1.2fr_1fr] sm:py-10">
              <span className="font-mono text-[clamp(12px,0.625vw,17px)] text-muted transition-colors group-hover:text-bg/70">0{i + 1}</span>
              <h3 className="font-display text-[26px] font-medium uppercase leading-none tracking-[-0.02em] transition-transform duration-500 group-hover:translate-x-3 sm:text-[4vw]">
                {s.title}
              </h3>
              <div className="col-start-2 sm:col-start-3">
                <p className="text-[clamp(14px,0.729vw,20px)] leading-[1.6] text-fg/70 transition-colors group-hover:text-bg/80">{s.text}</p>
                <p className="mt-2 font-mono text-[clamp(11px,0.573vw,16px)] uppercase tracking-[0.12em] text-muted transition-colors group-hover:text-bg/60">{s.tags.join(" · ")}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* Preview that trails the pointer (fine pointers only) */}
      <div
        ref={preview}
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 z-10 hidden -translate-x-1/2 -translate-y-1/2 transition-[opacity,scale] duration-300 md:block ${
          active === null ? "scale-50 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        <div
          className="grid h-40 w-40 rotate-[-8deg] place-items-center rounded-[24px] border-4 border-bg font-display text-[56px] font-semibold text-bg shadow-2xl transition-colors duration-300"
          style={{ background: PREVIEW[active ?? 0].bg }}
        >
          {PREVIEW[active ?? 0].glyph}
        </div>
      </div>
    </section>
  );
}
