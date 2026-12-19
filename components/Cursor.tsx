"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Custom cursor: a dot that trails the pointer and swells over links. Elements
 * with data-cursor="Label" turn it into a big ember disc with that label.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [hover, setHover] = useState(false);
  const [hide, setHide] = useState(false);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- only known in the browser
    setOn(true);
    document.documentElement.classList.add("has-cursor");
    const el = dot.current!;
    gsap.set(el, { xPercent: -50, yPercent: -50 });
    const x = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });

    const move = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      const t = e.target as HTMLElement;
      const withLabel = t.closest<HTMLElement>("[data-cursor]");
      setLabel(withLabel ? withLabel.dataset.cursor! : null);
      setHover(!withLabel && !!t.closest("a, button, [role='button']"));
      setHide(!!t.closest("[data-cursor-hide]"));
    };
    const leave = () => gsap.to(el, { opacity: 0, duration: 0.2 });
    const enter = () => gsap.to(el, { opacity: 1, duration: 0.2 });
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
    };
  }, []);

  const size = hide ? 12 : label ? 96 : hover ? 46 : 12;
  return (
    <div
      ref={dot}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[100] grid place-items-center rounded-full transition-[width,height,background-color] duration-300 ease-out ${
        on ? "" : "hidden"
      } ${label ? "bg-ember" : "bg-fg mix-blend-difference"}`}
      style={{ width: size, height: size }}
    >
      <span
        className={`font-mono text-[clamp(11px,0.573vw,16px)] uppercase tracking-[0.12em] text-bg transition-opacity duration-200 ${label ? "opacity-100" : "opacity-0"}`}
      >
        {label}
      </span>
    </div>
  );
}
