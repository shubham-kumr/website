"use client";

import { useEffect, useRef, useState } from "react";
import NavMenu from "@/components/NavMenu";
import { scrollToHash } from "@/components/SmoothScroll";
import StickerButton from "@/components/StickerButton";
import ThemeToggle from "@/components/ThemeToggle";

/*
 * The floating bar at the top: the sticker (back to the top of the page), the
 * options with their cards (see NavMenu) and the dark mode switch.
 */

export default function Toolbar() {
  const nav = useRef<HTMLElement>(null);
  const [tab, setTab] = useState<string | null>(null);
  useEffect(() => {
    if (!tab) return;
    const outside = (e: PointerEvent) => {
      if (!nav.current!.contains(e.target as Node)) setTab(null);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      nav.current!.querySelector<HTMLElement>("[aria-expanded='true']")?.focus();
      setTab(null);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [tab]);

  return (
    <nav ref={nav} aria-label="Main" className={`fixed inset-x-0 top-3 z-50 mx-auto flex w-fit items-center rounded-full border border-line p-1 text-fg shadow-lg shadow-black/5 backdrop-blur-md transition-colors duration-300 ${tab ? "bg-bg" : "bg-bg/85"}`}>
      <StickerButton
        quiet={!!tab}
        onClick={() => {
          setTab(null);
          scrollToHash("#top");
        }}
        className="group relative grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      />
      <NavMenu tab={tab} onTab={setTab} />
      <span aria-hidden="true" className="mx-1 h-5 w-px shrink-0 bg-line" />
      <ThemeToggle />
    </nav>
  );
}
