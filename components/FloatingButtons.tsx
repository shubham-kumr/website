"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import BookButton from "@/components/BookButton";
import { scrollToHash } from "@/components/SmoothScroll";

/*
 * The bottom right corner. "Book a call" comes in after the hero and leaves
 * before the newsletter and footer, which have their own buttons. The arrow
 * back to the top sits above it, and takes its place once it has left.
 */

const corner = "fixed bottom-[max(16px,env(safe-area-inset-bottom))] right-4 z-30 rounded-full shadow-lg transition-[opacity,translate] duration-500 ease-[cubic-bezier(.2,.9,.2,1)] sm:bottom-6 sm:right-6";
const away = "translate-y-[150%] opacity-0";

export default function FloatingButtons() {
  const path = usePathname();
  const [call, setCall] = useState(false);
  const [arrow, setArrow] = useState(false);

  useEffect(() => {
    const update = () => {
      const h = window.innerHeight;
      const scrolled = window.scrollY > h * 0.6;
      const end = document.getElementById("updates")?.getBoundingClientRect().top ?? Infinity;
      setArrow(scrolled);
      setCall((scrolled || !document.getElementById("top")) && end > h * 0.8);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [path]);

  return (
    <>
      <button
        type="button"
        aria-label="Back to top"
        inert={!arrow}
        onClick={() => scrollToHash("#top")}
        className={`${corner} group grid h-11 w-11 cursor-pointer place-items-center border border-line bg-bg/85 text-fg shadow-black/10 backdrop-blur-md hover:border-fg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${arrow ? (call ? "-translate-y-14" : "") : away}`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M12 19V5M6 11l6-6 6 6" />
        </svg>
      </button>
      <div id="floating-call" inert={!call} className={`${corner} font-footer shadow-black/20 ${call ? "" : away}`}>
        <BookButton text="Book a call" size="sm" />
      </div>
    </>
  );
}
