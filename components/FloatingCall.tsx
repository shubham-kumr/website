"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import BookButton from "@/components/BookButton";

/*
 * "Book a call", floating in the bottom right corner. It comes in after the
 * hero and leaves before the newsletter and footer, which have their own buttons.
 */
export default function FloatingCall() {
  const path = usePathname();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const update = () => {
      const h = window.innerHeight;
      const pastHero = !document.getElementById("top") || window.scrollY > h * 0.6;
      const end = document.getElementById("updates")?.getBoundingClientRect().top ?? Infinity;
      setShown(pastHero && end > h * 0.8);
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
    <div
      id="floating-call"
      inert={!shown}
      className={`font-footer fixed bottom-[max(16px,env(safe-area-inset-bottom))] right-4 z-30 rounded-full shadow-lg shadow-black/20 transition-[opacity,translate] duration-500 ease-[cubic-bezier(.2,.9,.2,1)] sm:bottom-6 sm:right-6 ${shown ? "" : "translate-y-[150%] opacity-0"}`}
    >
      <BookButton text="Book a call" size="sm" />
    </div>
  );
}
