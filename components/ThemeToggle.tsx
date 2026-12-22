"use client";

import { useSyncExternalStore } from "react";

/* Light or dark, kept as data-theme on <html>. The choice is remembered; layout.tsx restores it. */

function subscribe(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}

export default function ThemeToggle() {
  const dark = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.theme === "dark",
    () => false,
  );

  const toggle = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked; the theme still changes for this visit
    }
  };

  return (
    <button type="button" aria-pressed={dark} aria-label="Dark theme" title={dark ? "Switch to light" : "Switch to dark"} onClick={toggle} className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full transition-colors duration-200 hover:bg-fg/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
      {/* Both icons are always there and CSS shows the right one, so a saved theme never flashes the wrong icon */}
      <svg viewBox="0 0 24 24" className="theme-sun h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4.2" fill="currentColor" />
        <path d="M12 2.500v2M12 19.500v2M2.5 12h2M19.5 12h2M5.3 5.300l1.4 1.400M17.3 17.300l1.4 1.400M5.3 18.700l1.4-1.400M17.3 6.700l1.4-1.4" />
      </svg>
      <svg viewBox="0 0 24 24" className="theme-moon h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M20.5 14.200A8.7 8.7 0 0 1 9.8 3.500a8.7 8.7 0 1 0 10.7 10.700z" />
      </svg>
    </button>
  );
}
