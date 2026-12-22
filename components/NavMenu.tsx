"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { openBooking } from "@/components/Booking";
import { FEATURED, OPEN_SOURCE, PACKAGES, THOUGHTS } from "@/lib/site";

/*
 * The toolbar's options: each opens a small card under the bar with its
 * content. Everything shown comes from lib/site.ts.
 */

const focus = "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent";
const row = `flex items-center gap-3 rounded-[18px] p-2 text-left transition-colors duration-200 hover:bg-fg/[0.06] ${focus}`;

/** Window event that opens the Work card. */
export const SHOW_WORK = "show-work";

const PROJECTS = [
  { title: FEATURED.title, kind: FEATURED.kind, image: FEATURED.images.hero, focus: "center top", href: FEATURED.url },
  ...OPEN_SOURCE.map((p) => ({ title: p.title, kind: p.kind, image: p.image, focus: p.focus, href: p.live })),
];

function Work() {
  return PROJECTS.map((p) => (
    <a key={p.title} href={p.href} target="_blank" rel="noopener noreferrer" className={`group ${row}`}>
      <span className="relative h-14 w-20 shrink-0 overflow-hidden rounded-[12px] bg-bg-2 ring-1 ring-line">
        <Image src={p.image} alt="" fill sizes="80px" className="object-cover" style={{ objectPosition: p.focus }} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-medium">{p.title}</span>
        <span className="block text-[13px] text-muted">{p.kind}</span>
      </span>
      <svg viewBox="0 0 24 24" className="mr-2 h-4 w-4 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M7 17 17 7M8 7h9v9" />
      </svg>
    </a>
  ));
}

function Pricing() {
  return PACKAGES.map((p) => (
    <button key={p.name} type="button" onClick={() => openBooking(undefined, p.name)} className={`${row} cursor-pointer px-3`}>
      <span className="min-w-0 flex-1">
        <span className="block font-medium">{p.name}</span>
        <span className="block text-[13px] text-muted">{p.for}</span>
      </span>
      <span className="shrink-0 text-right text-[13px]">
        <span className="block">{p.price || "Get a quote"}</span>
        <span className="block text-muted">{p.time}</span>
      </span>
    </button>
  ));
}

function Thoughts() {
  if (!THOUGHTS.length) return <p className="px-3 py-5 text-center text-muted">Nothing here yet. The first one is on its way.</p>;
  return THOUGHTS.map((t) => (
    <a key={t.href} href={t.href} target="_blank" rel="noopener noreferrer" className={`${row} px-3`}>
      <span className="min-w-0 flex-1 font-medium">{t.title}</span>
      <span className="shrink-0 text-[13px] text-muted">{t.date}</span>
    </a>
  ));
}

const TABS = [
  { label: "Work", Panel: Work },
  { label: "Pricing", Panel: Pricing },
  { label: "Thoughts", Panel: Thoughts },
];
const item = `flex h-10 shrink-0 cursor-pointer items-center rounded-full px-2 min-[360px]:px-3 text-[14px] font-medium transition-colors duration-200 sm:px-4 ${focus}`;

export default function NavMenu({ tab, onTab }: { tab: string | null; onTab: (tab: string | null) => void }) {
  // The card keeps its last content while it fades out
  const [shown, setShown] = useState("Work");
  if (tab && tab !== shown) setShown(tab);
  const Panel = TABS.find((t) => t.label === shown)!.Panel;

  // "See my work" on the page opens the Work card
  const card = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const show = () => {
      onTab("Work");
      setTimeout(() => card.current?.querySelector("a")?.focus({ preventScroll: true }), 60);
    };
    window.addEventListener(SHOW_WORK, show);
    return () => window.removeEventListener(SHOW_WORK, show);
  }, [onTab]);

  return (
    <>
      {TABS.map(({ label }) => (
        <button
          key={label}
          type="button"
          aria-expanded={tab === label}
          aria-controls="nav-card"
          onClick={() => onTab(tab === label ? null : label)}
          className={`${item} ${tab === label ? "bg-fg/10" : "hover:bg-fg/[0.06]"}`}
        >
          {label}
        </button>
      ))}
      <div
        ref={card}
        id="nav-card"
        inert={!tab}
        data-lenis-prevent
        className={`absolute left-1/2 top-full mt-2 flex max-h-[calc(100svh-90px)] w-[min(calc(100vw-24px),400px)] -translate-x-1/2 flex-col overflow-y-auto overscroll-contain rounded-[24px] border border-line bg-bg p-1.5 text-[15px] shadow-lg shadow-black/5 transition-[opacity,translate] duration-300 ${tab ? "" : "-translate-y-2 opacity-0"}`}
      >
        <Panel />
      </div>
    </>
  );
}
