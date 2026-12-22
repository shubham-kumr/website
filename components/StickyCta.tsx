"use client";

import { useEffect, useState } from "react";
import { ScrambleLabel } from "@/components/Scramble";

/*
 * Keeps the next step one tap away: a small "Book a free call" pill appears
 * once the visitor scrolls past the landing section and hides again at the
 * footer, which has its own buttons.
 */
export default function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const update = () => {
      const hero = document.getElementById("top");
      const contact = document.getElementById("contact");
      const pastHero = !!hero && hero.getBoundingClientRect().bottom < window.innerHeight * 0.3;
      const atFooter = !!contact && window.scrollY + window.innerHeight > document.documentElement.scrollHeight - contact.offsetHeight * 0.6;
      setShow(pastHero && !atFooter);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <a
      href="#contact"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      className={`group fixed bottom-5 left-5 z-40 flex h-12 items-center gap-2.5 rounded-full bg-fg pl-4 pr-1.5 text-[15px] font-medium text-bg shadow-[0_12px_30px_-12px_rgba(0,0,0,0.45)] transition-[transform,opacity] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] sm:bottom-8 sm:left-10 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <span aria-hidden="true" className="pulse-dot h-2 w-2 rounded-full bg-signal" />
      <ScrambleLabel text="Book a free call" />
      <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-signal text-fg">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </a>
  );
}
