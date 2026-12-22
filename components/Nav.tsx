"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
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
      // The landing section has its own links, so the bar stays hidden there.
      // Past it: hide on the way down, show on the way up.
      gsap.set(root.current, { yPercent: -120 });
      const show = gsap.quickTo(root.current, "yPercent", { duration: 0.5, ease: "power3.out" });
      let last = window.scrollY;
      let shown = false;
      const onScroll = () => {
        const y = window.scrollY;
        const hero = document.getElementById("top")?.offsetHeight ?? 0;
        const want = y > hero * 0.8 && (y < last - 2 || (shown && y <= last + 2));
        if (want !== shown) {
          shown = want;
          show(want ? 0 : -120);
        }
        last = y;
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      gsap.to("[data-progress]", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
      return () => window.removeEventListener("scroll", onScroll);
    },
    { scope: root },
  );

  return (
    <>
      <header ref={root} className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-bg/80 backdrop-blur-md">
        <nav className="flex items-center justify-between px-5 py-4 text-fg sm:px-10" aria-label="Main">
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
              <a href="#contact" className="roll-host flex items-center gap-2.5 rounded-full border border-fg/20 px-4 py-2 text-[clamp(14px,0.729vw,20px)] font-medium">
                <span className="pulse-dot h-2 w-2 rounded-full bg-signal" />
                <Roll>Book a free call</Roll>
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
        <div className="h-px origin-left scale-x-0 bg-accent" data-progress />
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[60] flex flex-col justify-between bg-accent p-6 text-bg transition-[clip-path] duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] md:hidden ${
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
