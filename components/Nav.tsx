"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, onIntro } from "@/lib/gsap";
import { NAV, SITE } from "@/lib/site";
import Magnetic from "@/components/Magnetic";

function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>{children}</span>
    </span>
  );
}

export default function Nav() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useGSAP(
    () => {
      const enter = gsap.fromTo(root.current, { yPercent: -120 }, { yPercent: 0, duration: 1, ease: "expo.out", delay: 0.6, paused: true });
      const off = onIntro(() => enter.play());

      // Hide on the way down, show on the way up
      const show = gsap.quickTo(root.current, "yPercent", { duration: 0.5, ease: "power3.out" });
      ScrollTrigger.create({
        start: 200,
        end: "max",
        onUpdate: (self) => show(self.direction === 1 ? -120 : 0),
        onLeaveBack: () => show(0),
      });
      gsap.to("[data-progress]", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
      return off;
    },
    { scope: root },
  );

  return (
    <>
      <header ref={root} className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
        <nav className="flex items-center justify-between px-5 py-5 text-[#ede9e2] sm:px-10" aria-label="Main">
          <a href="#top" className="roll-host font-display text-[clamp(20px,1.042vw,29px)] font-semibold tracking-[-0.02em]" aria-label="Back to top">
            <Roll>SK©</Roll>
          </a>

          <ul className="hidden items-center gap-9 md:flex">
            {NAV.map((n, i) => (
              <li key={n.href}>
                <a href={n.href} className="roll-host flex items-baseline gap-1.5 text-[clamp(14px,0.729vw,20px)] font-medium">
                  <span className="font-mono text-[clamp(10px,0.521vw,14px)] opacity-50">0{i + 1}</span>
                  <Roll>{n.label}</Roll>
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <Magnetic>
              <a href={`mailto:${SITE.email}`} className="roll-host flex items-center gap-2.5 rounded-full border border-[#ede9e2]/40 px-4 py-2 text-[clamp(14px,0.729vw,20px)] font-medium">
                <span className="pulse-dot h-2 w-2 rounded-full bg-[#3ee0c5]" />
                <Roll>Let&apos;s talk</Roll>
              </a>
            </Magnetic>
          </div>

          <button
            type="button"
            className="font-mono text-[clamp(12px,0.625vw,17px)] uppercase tracking-[0.16em] md:hidden"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            Menu
          </button>
        </nav>
        <div className="h-px origin-left scale-x-0 bg-[#ede9e2]/60" data-progress />
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[60] flex flex-col justify-between bg-ember p-6 text-bg transition-[clip-path] duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] md:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <div className="flex justify-between font-mono text-[clamp(12px,0.625vw,17px)] uppercase tracking-[0.16em]">
          <span>Menu</span>
          <button type="button" onClick={() => setOpen(false)}>
            Close
          </button>
        </div>
        <ul className="space-y-1">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href} onClick={() => setOpen(false)} className="font-display text-[15vw] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <a href={`mailto:${SITE.email}`} className="text-[clamp(15px,0.781vw,22px)] font-medium underline underline-offset-4">
          {SITE.email}
        </a>
      </div>
    </>
  );
}
