"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, onIntro } from "@/lib/gsap";
import { NAV, SITE } from "@/lib/site";
import Character, { type CharacterHandle } from "@/components/Character";

/*
 * Landing section: a quiet top bar, then the centrepiece: an illustrated
 * character who follows the cursor and waves and says hi when clicked.
 * My name sits bottom left, a small status widget bottom right.
 */

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const me = useRef<CharacterHandle>(null);
  const [hi, setHi] = useState(false);

  useGSAP(
    () => {
      const tl = gsap.timeline({ paused: true });
      tl.from("[data-pop]", { y: 60, opacity: 0, duration: 1.2, ease: "expo.out", stagger: 0.12, immediateRender: true })
        .from("[data-fade]", { opacity: 0, y: 16, duration: 0.9, ease: "power3.out", stagger: 0.06, immediateRender: true }, 0.3)
        .call(() => me.current?.wave(), [], 1.1);
      return onIntro(() => tl.play());
    },
    { scope: root },
  );

  const sayHi = () => {
    me.current?.wave();
    setHi(true);
  };

  return (
    <section ref={root} id="top" className="font-footer relative flex min-h-[100svh] flex-col overflow-hidden px-5 pb-5 pt-5 sm:px-6 sm:pb-6">
      {/* Top bar */}
      <div data-fade className="relative z-20 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <a href="#top" className="whitespace-nowrap text-[19px] font-medium tracking-[-0.02em]">
            {SITE.name}
          </a>
          <span className="hidden whitespace-nowrap rounded-[6px] bg-fg/[0.07] px-2.5 py-1.5 text-[14px] lg:inline">{SITE.role.split(" &")[0]}</span>
        </div>
        <ul className="hidden gap-[clamp(20px,2.5vw,40px)] text-[17px] lg:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="transition-opacity hover:opacity-50">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href={SITE.socials.find((s) => s.label === "GitHub")?.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hidden h-10 w-10 place-items-center rounded-[6px] border border-fg/15 transition-colors hover:bg-fg hover:text-bg sm:grid"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
            </svg>
          </a>
          <a
            href={`mailto:${SITE.email}`}
            aria-label="Email me"
            className="hidden h-10 w-10 place-items-center rounded-[6px] border border-fg/15 transition-colors hover:bg-fg hover:text-bg sm:grid"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
          </a>
          <span className="mx-2 hidden h-6 w-px bg-fg/15 sm:block" aria-hidden="true" />
          <a href="#contact" className="group flex h-10 items-center gap-2 whitespace-nowrap rounded-[6px] bg-fg px-4 text-[15px] text-bg">
            Book a free call
            <span className="h-2 w-2 rounded-full bg-signal transition-transform duration-300 group-hover:scale-150" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Centrepiece: me */}
      <div className="relative flex flex-1 items-end justify-center gap-[clamp(12px,2vw,40px)] pb-8 pt-12 sm:pb-6">
        <div className="relative z-10" data-pop>
          {/* Handwritten note */}
          <p data-fade className="font-hand pointer-events-none absolute -left-2 top-[2%] z-10 flex -rotate-6 items-end gap-1 whitespace-nowrap text-[clamp(20px,1.6vw,30px)] text-fg/70 sm:-left-24">
            {hi ? "hey, you!" : "click to say hi"}
            <svg viewBox="0 0 40 40" className="h-8 w-8 translate-y-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              <path d="M4 6c14 0 24 8 26 26M30 32l-6-5M30 32l3-7" />
            </svg>
          </p>
          <button type="button" onClick={sayHi} aria-label="Say hi" className="block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fg">
            <Character ref={me} className="h-[clamp(200px,52svh,620px)] w-auto" />
          </button>

          {/* The hello, after a click */}
          <div
            role="status"
            className={`absolute -top-16 left-[80%] z-10 max-sm:left-[8%] w-[min(250px,62vw)] origin-bottom-left rounded-[16px] rounded-bl-[4px] bg-fg p-4 text-bg shadow-[0_20px_40px_-15px_rgba(0,0,0,0.4)] transition-[transform,opacity] duration-500 ease-[cubic-bezier(.3,1.4,.5,1)] ${
              hi ? "scale-100 opacity-100" : "pointer-events-none scale-75 opacity-0"
            }`}
          >
            {hi && (
              <>
                <button type="button" onClick={() => setHi(false)} aria-label="Close" className="absolute right-2.5 top-2 text-[18px] leading-none text-bg/50 hover:text-bg">
                  &times;
                </button>
                <p className="pr-4 text-[15px] leading-[1.45]">
                  Hi, I&rsquo;m {SITE.first}! I build websites for small businesses and startups. Want one that brings you more customers?
                </p>
                <a href="#contact" className="mt-3 inline-flex items-center gap-2 rounded-full bg-signal px-3.5 py-1.5 text-[14px] font-medium text-fg">
                  Book a free call &rarr;
                </a>
              </>
            )}
          </div>
        </div>

      </div>

      {/* Bottom: name and line on the left, status widget on the right */}
      <div className="relative z-10 flex flex-wrap items-end justify-between gap-6">
        <div data-fade>
          <h1 className="text-[clamp(40px,3.6vw,68px)] font-medium leading-[1] tracking-[-0.04em]">{SITE.name}</h1>
          <p className="mt-4 max-w-[440px] text-[clamp(18px,1.2vw,22px)] leading-[1.4] text-fg/80">
            I design and build websites that help small businesses and startups get more customers.
          </p>
        </div>
        <a data-fade href="#contact" className="group flex items-center gap-4 rounded-[10px] bg-fg py-2.5 pl-3 pr-5 text-[15px] text-bg max-sm:w-full">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-bg/15" aria-hidden="true">
            <span className="pulse-dot h-2 w-2 rounded-full bg-signal" />
          </span>
          <span className="text-bg/60">Available now</span>
          <span className="h-4 w-px bg-bg/25" aria-hidden="true" />
          <span>Free 1st call &rarr;</span>
        </a>
      </div>
    </section>
  );
}
