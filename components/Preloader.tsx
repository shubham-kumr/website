"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, reduced } from "@/lib/gsap";

const WORDS = ["Research", "Design", "Prototype", "Build", "Ship"];

/** Counts to 100 while words flick past, then lifts away like a curtain. */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      const done = () => {
        document.documentElement.dataset.intro = "done";
        window.dispatchEvent(new Event("intro"));
      };
      if (reduced()) {
        setGone(true);
        done();
        return;
      }
      const count = { v: 0 };
      const num = root.current!.querySelector<HTMLElement>("[data-count]")!;
      const words = gsap.utils.toArray<HTMLElement>("[data-word]");

      const tl = gsap.timeline({
        onComplete: () => setGone(true),
      });
      tl.to(count, {
        v: 100,
        duration: 2.2,
        ease: "power2.inOut",
        onUpdate: () => (num.textContent = String(Math.round(count.v)).padStart(3, "0")),
      });
      // GSAP owns the word positions: every word starts below the mask, one at a time
      // slides in, then slides out above before the next arrives
      gsap.set(words, { y: 0, yPercent: 130, autoAlpha: 1 });
      // Like a reel: each new word pushes the previous one out, in the same motion
      words.forEach((w, i) => {
        tl.to(w, { yPercent: 0, duration: 0.32, ease: "power3.inOut" }, i * 0.42);
        if (i < words.length - 1) tl.to(w, { yPercent: -130, duration: 0.32, ease: "power3.inOut" }, (i + 1) * 0.42);
      });
      tl.to("[data-bar]", { scaleX: 1, duration: 2.2, ease: "power2.inOut" }, 0);
      tl.to("[data-inner]", { opacity: 0, y: -30, duration: 0.4, ease: "power2.in" }, ">+0.1");
      tl.add(done, ">-0.1");
      tl.to(root.current, { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "expo.inOut" }, "<");
    },
    { scope: root },
  );

  if (gone) return null;
  return (
    <div ref={root} className="fixed inset-0 z-[95] bg-[#070708] text-fg" style={{ clipPath: "inset(0 0 0% 0)" }} aria-hidden="true">
      <div data-inner className="flex h-full flex-col justify-between p-6 sm:p-10">
        <div className="flex justify-between font-mono text-[clamp(11px,0.573vw,16px)] uppercase tracking-[0.18em] text-muted">
          <span>Shubham Kumar</span>
          <span>Portfolio ©2026</span>
        </div>
        <div className="relative h-[1.3em] overflow-hidden font-serif text-[44px] italic leading-[1.3] sm:text-[72px]">
          {WORDS.map((w) => (
            <span key={w} data-word className="invisible absolute inset-x-0 top-0 block h-[1.3em] whitespace-nowrap leading-[1.3]">
              {w}
            </span>
          ))}
        </div>
        <div>
          <div className="mb-4 h-px w-full bg-line">
            <div data-bar className="h-full origin-left scale-x-0 bg-ember" />
          </div>
          <div className="flex items-end justify-between">
            <span className="font-mono text-[clamp(11px,0.573vw,16px)] uppercase tracking-[0.18em] text-muted">Loading experience</span>
            <span data-count className="font-display text-[22vw] font-semibold leading-[0.8] tracking-[-0.04em] sm:text-[16vw]">
              000
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
