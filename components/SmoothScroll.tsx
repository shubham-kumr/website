"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, onIntro, reduced } from "@/lib/gsap";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Scroll to an in-page anchor, smoothly when Lenis is running. */
export function scrollToHash(hash: string) {
  const target = hash === "#top" ? 0 : (document.querySelector(hash) as HTMLElement | null);
  if (target === null) return;
  if (window.__lenis) window.__lenis.scrollTo(target, { duration: 1.6 });
  else if (target === 0) window.scrollTo({ top: 0, behavior: "smooth" });
  else target.scrollIntoView({ behavior: "smooth" });
}

/** Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync. */
export default function SmoothScroll() {
  useEffect(() => {
    if (reduced()) return;
    // Smooths each wheel step but stops soon after the wheel does; no bounce past the ends
    const lenis = new Lenis({ lerp: 0.2, wheelMultiplier: 1, overscroll: false, stopInertiaOnNavigate: true });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // Hold the page still until the preloader is done
    const release = onIntro(() => {
      lenis.start();
      ScrollTrigger.refresh();
    });
    if (document.documentElement.dataset.intro !== "done") lenis.stop();

    // Hijack in-page links so they glide instead of jump
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      const a = (e.target as HTMLElement).closest("a[href^='#']") as HTMLAnchorElement | null;
      if (!a) return;
      e.preventDefault();
      scrollToHash(a.getAttribute("href")!);
    };
    document.addEventListener("click", onClick);

    return () => {
      release();
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);
  return null;
}
