"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { scrollToHash } from "@/components/SmoothScroll";
import { NAV, SITE } from "@/lib/site";

/* The toolbar's options, in the bar on wider screens, on a full screen on phones. */

const focus = "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent";

/** A link to a section of the page we are already on glides there instead of jumping. */
function glide(e: MouseEvent, path: string, href: string) {
  const [page, id] = href.split("#");
  if (!id || page !== path) return;
  e.preventDefault();
  // Wait a moment, so an open phone menu has let go of the page
  setTimeout(() => scrollToHash(`#${id}`), 0);
}

/** Wider screens: the options in the bar; the current page is marked. */
export function BarLinks() {
  const path = usePathname();
  return NAV.map(({ label, href }) => (
    <Link
      key={href}
      href={href}
      onClick={(e) => glide(e, path, href)}
      aria-current={path === href ? "page" : undefined}
      className={`hidden h-10 shrink-0 items-center rounded-full px-4 text-[14px] font-medium transition-colors duration-200 sm:flex ${path === href ? "bg-fg/10" : "hover:bg-fg/[0.06]"} ${focus}`}
    >
      {label}
    </Link>
  ));
}

/** Phones: the three-line icon in the bar; it turns into a cross while the menu is open. */
export function MenuButton({ open, onClick }: { open: boolean; onClick: () => void }) {
  const bar = "absolute left-3 h-0.5 w-5 rounded-full bg-current transition duration-300";
  return (
    <button type="button" aria-label="Menu" aria-expanded={open} aria-controls="nav-phone" onClick={onClick} className={`relative h-11 w-11 shrink-0 cursor-pointer rounded-full sm:hidden ${focus}`}>
      <span aria-hidden="true" className={`${bar} top-[15px] ${open ? "translate-y-1.5 rotate-45" : ""}`} />
      <span aria-hidden="true" className={`${bar} top-[21px] ${open ? "scale-x-0" : ""}`} />
      <span aria-hidden="true" className={`${bar} top-[27px] ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
    </button>
  );
}

// Profiles still pointing at a bare site such as https://x.com are left out until they have a real address
const CONTACT = [
  ...SITE.socials.filter((l) => new URL(l.href).pathname !== "/"),
  { label: "Email", href: `mailto:${SITE.email}` },
];

/** Phones: a dark panel over the whole screen, in both themes. Pages at the top, contact links at the bottom. */
export function PhoneMenu({ open, onPick }: { open: boolean; onPick: () => void }) {
  const path = usePathname();
  const line = `block w-fit rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white`;
  return (
    <div
      id="nav-phone"
      inert={!open}
      data-lenis-prevent
      className={`font-footer fixed inset-1.5 z-40 flex flex-col justify-between gap-12 overflow-y-auto overscroll-contain rounded-[26px] bg-[#141414] px-7 pb-8 pt-24 text-white ring-1 ring-white/10 transition-[opacity,translate] duration-300 sm:hidden ${open ? "" : "-translate-y-3 opacity-0"}`}
    >
      <ul className="text-[clamp(46px,14.5vw,64px)] font-medium leading-[1.18] tracking-[-0.045em]">
        {NAV.map(({ label, href }, i) => (
          <li key={href} className={`transition duration-500 ease-[cubic-bezier(.2,.9,.2,1)] ${open ? "" : "translate-y-6 opacity-0"}`} style={{ transitionDelay: open ? `${60 + i * 50}ms` : "0ms" }}>
            <Link href={href} onClick={(e) => { onPick(); glide(e, path, href); }} aria-current={path === href ? "page" : undefined} className={`${line} ${path === href ? "text-white/50" : ""}`}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <ul className="text-[20px]">
        {CONTACT.map(({ label, href }) => (
          <li key={label}>
            <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`${line} py-1.5 leading-[1.3]`}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
