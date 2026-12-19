"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * An endless band of words. It drifts on its own, speeds up and changes
 * direction with your scroll, and leans (skews) with scroll velocity.
 */
export default function Marquee({
  items,
  reverse = false,
  tone = "plain",
  tilt = 0,
}: {
  items: string[];
  reverse?: boolean;
  tone?: "plain" | "ember";
  tilt?: number;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const track = root.current!.querySelector<HTMLElement>("[data-track]")!;
      const dir0 = reverse ? -1 : 1;
      let dir = dir0;
      let boost = 0;
      let x = 0;
      const skew = gsap.quickTo(track, "skewX", { duration: 0.4, ease: "power3" });

      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const v = self.getVelocity();
          dir = self.direction === 1 ? dir0 : -dir0;
          boost = Math.min(Math.abs(v) / 120, 14);
          skew(gsap.utils.clamp(-12, 12, (v / 200) * -dir0));
        },
      });

      const tick = () => {
        const half = track.scrollWidth / 2;
        x -= (0.6 + boost) * dir;
        boost *= 0.93;
        if (boost < 0.05) skew(0);
        if (x <= -half) x += half;
        if (x > 0) x -= half;
        gsap.set(track, { x });
      };
      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    },
    { scope: root },
  );

  const row = (copy: number) =>
    items.map((t, i) => (
      <span key={`${copy}-${i}`} className="flex shrink-0 items-center" aria-hidden={copy === 1 || undefined}>
        <span className={i % 2 ? "font-serif font-normal normal-case italic" : ""}>{t}</span>
        <span className={`mx-[3vw] inline-block text-[0.5em] ${tone === "ember" ? "text-bg" : "text-ember"}`}>✺</span>
      </span>
    ));

  return (
    <div
      ref={root}
      className={`overflow-hidden py-5 sm:py-7 ${tone === "ember" ? "bg-ember text-bg" : "border-y border-line bg-bg text-fg"}`}
      style={{ rotate: `${tilt}deg`, width: tilt ? "104%" : undefined, marginLeft: tilt ? "-2%" : undefined }}
    >
      <div data-track className="flex w-max font-display text-[12vw] font-semibold uppercase leading-[0.95] tracking-[-0.03em] sm:text-[7vw]">
        {row(0)}
        {row(1)}
      </div>
    </div>
  );
}
