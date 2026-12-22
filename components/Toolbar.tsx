"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { usePathname } from "next/navigation";
import { BarLinks, MenuButton, PhoneMenu } from "@/components/NavMenu";
import { scrollToHash } from "@/components/SmoothScroll";
import StickerButton from "@/components/StickerButton";
import ThemeToggle from "@/components/ThemeToggle";

const PHONE = "(max-width: 639.98px)"; // below Tailwind's sm

/*
 * The floating bar at the top: the sticker (home), the pages (see NavMenu) and
 * the dark mode switch. On phones a menu icon opens the pages on a full screen.
 */

export default function Toolbar() {
  const nav = useRef<HTMLElement>(null);
  const path = usePathname();
  const [menu, setMenu] = useState(false);

  // The page holds still behind the full-screen menu, which closes on Escape
  // or if the window grows past phone size
  useEffect(() => {
    if (!menu) return;
    window.__lenis?.stop();
    const phone = window.matchMedia(PHONE);
    const grown = () => setMenu(false);
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      nav.current!.querySelector<HTMLElement>("[aria-controls='nav-phone']")?.focus();
      setMenu(false);
    };
    phone.addEventListener("change", grown);
    document.addEventListener("keydown", escape);
    return () => {
      phone.removeEventListener("change", grown);
      document.removeEventListener("keydown", escape);
      window.__lenis?.start();
    };
  }, [menu]);

  const home = (e: MouseEvent) => {
    setMenu(false);
    if (path !== "/") return;
    // Already home: glide to the top, once the menu has let go of the page
    e.preventDefault();
    setTimeout(() => scrollToHash("#top"), 0);
  };

  return (
    <nav ref={nav} aria-label="Main">
      <div className={`fixed inset-x-0 top-3 z-50 mx-auto flex w-fit items-center rounded-full border border-line p-1 text-fg shadow-lg shadow-black/5 backdrop-blur-md transition-colors duration-300 ${menu ? "bg-bg" : "bg-bg/85"}`}>
        <StickerButton
          quiet={menu}
          onClick={home}
          className="group relative grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        />
        <BarLinks />
        <span aria-hidden="true" className="mx-1 hidden h-5 w-px shrink-0 bg-line sm:block" />
        <ThemeToggle />
        <MenuButton open={menu} onClick={() => setMenu(!menu)} />
      </div>
      <PhoneMenu open={menu} onPick={() => setMenu(false)} />
    </nav>
  );
}
