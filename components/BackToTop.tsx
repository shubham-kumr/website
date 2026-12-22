"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import Magnetic from "@/components/Magnetic";

const R = 26;
const C = 2 * Math.PI * R;

/**
 * Floating "back to top" button. Appears once you scroll past the first
 * screen; its ring fills with scroll progress.
 */
export default function BackToTop() {
  const ring = useRef<SVGCircleElement>(null);
  const [shown, setShown] = useState(false);

  useGSAP(() => {
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        ring.current?.setAttribute("stroke-dashoffset", String(C * (1 - self.progress)));
        setShown(self.scroll() > window.innerHeight * 0.8);
      },
    });
  });

  return (
    <div
      className={`fixed bottom-5 right-5 z-[55] transition-all duration-500 ease-[cubic-bezier(.2,.8,.2,1)] sm:bottom-8 sm:right-8 ${
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <Magnetic strength={0.4}>
        <a
          href="#top"
          aria-label="Back to top"
          tabIndex={shown ? 0 : -1}
          className="group relative grid h-14 w-14 place-items-center rounded-full bg-bg/80 text-fg border border-line shadow-[0_10px_30px_-10px_rgba(11,13,18,0.25)] backdrop-blur-md transition-colors duration-300 hover:bg-accent hover:text-bg sm:h-16 sm:w-16"
          onClick={() => gsap.fromTo("[data-arrow]", { yPercent: 0 }, { yPercent: -160, duration: 0.35, ease: "power2.in", yoyo: true, repeat: 1 })}
        >
          <svg viewBox="0 0 60 60" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="30" cy="30" r={R} fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="2" />
            <circle ref={ring} cx="30" cy="30" r={R} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C} className="transition-colors group-hover:stroke-bg" />
          </svg>
          <span className="overflow-hidden">
            <svg data-arrow viewBox="0 0 24 24" className="block h-5 w-5" aria-hidden="true">
              <path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </a>
      </Magnetic>
    </div>
  );
}
