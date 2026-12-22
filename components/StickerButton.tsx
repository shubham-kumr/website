"use client";

import { useCallback, useEffect, useRef, type MouseEvent } from "react";
import Link from "next/link";
import { reduced } from "@/lib/gsap";
import { NAV_LINES } from "@/lib/stickers";

const pick = (list: string[]) => list[Math.floor(Math.random() * list.length)];
// The face is drawn tilted (-rotate-12), so the look direction is turned back by the same angle
const TILT = (-12 * Math.PI) / 180;

/** The home link: a face that watches the pointer and talks, like the ones in the pile. */
export default function StickerButton({ quiet, onClick, className }: { quiet: boolean; onClick: (e: MouseEvent) => void; className: string }) {
  const host = useRef<HTMLAnchorElement>(null);
  const eyes = useRef<SVGGElement>(null);
  const bubble = useRef<HTMLSpanElement>(null);
  const typing = useRef<ReturnType<typeof setTimeout>>(undefined);
  const talking = useRef(false);

  const speak = useCallback((text: string) => {
    const say = bubble.current;
    if (!say) return;
    clearTimeout(typing.current);
    talking.current = true;
    say.style.opacity = "1";
    let n = reduced() ? text.length - 1 : 0;
    const type = () => {
      say.textContent = text.slice(0, ++n);
      typing.current = n < text.length ? setTimeout(type, 38) : setTimeout(hush, 1900);
    };
    const hush = () => {
      talking.current = false;
      say.style.opacity = "0";
    };
    type();
  }, []);

  // The open menu fills the screen, so the face keeps quiet meanwhile
  useEffect(() => {
    if (!quiet) return;
    clearTimeout(typing.current);
    talking.current = false;
    bubble.current!.style.opacity = "0";
  }, [quiet]);

  useEffect(() => {
    const look = (e: PointerEvent) => {
      const r = host.current!.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const reach = Math.min(1, Math.hypot(dx, dy) / 80) * 3;
      const a = Math.atan2(dy, dx) - TILT;
      eyes.current!.style.transform = `translate(${(Math.cos(a) * reach).toFixed(2)}px, ${(Math.sin(a) * reach).toFixed(2)}px)`;
    };
    window.addEventListener("pointermove", look, { passive: true });
    return () => {
      window.removeEventListener("pointermove", look);
      clearTimeout(typing.current);
    };
  }, []);

  // Now and then it says something by itself, unless the visitor prefers less motion
  useEffect(() => {
    if (quiet) return;
    const chatter = setInterval(() => {
      if (!talking.current && !document.hidden && !reduced()) speak(pick(NAV_LINES.idle));
    }, 12000);
    return () => clearInterval(chatter);
  }, [quiet, speak]);

  return (
    <Link
      ref={host}
      href="/"
      aria-label="Home"
      onPointerEnter={() => !quiet && !talking.current && speak(pick(NAV_LINES.hover))}
      onClick={onClick}
      className={className}
    >
      <svg viewBox="0 0 32 32" className="h-8 w-8 -rotate-12 transition-transform duration-300 group-hover:scale-110" aria-hidden="true">
        <circle cx="16" cy="16" r="12.5" fill="#a99bff" />
        <g ref={eyes} fill="#111" className="transition-transform duration-150 ease-out">
          <rect className="sticker-eye" x="11" y="12.5" width="3.2" height="6" rx="1.6" />
          <rect className="sticker-eye" x="18" y="12.5" width="3.2" height="6" rx="1.6" />
        </g>
      </svg>
      {/* Decorative speech bubble, hanging just below the bar */}
      <span
        ref={bubble}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap rounded-full bg-fg px-3.5 py-1.5 text-[14px] font-medium text-bg opacity-0 ring-2 ring-bg transition-opacity duration-200"
      />
    </Link>
  );
}
