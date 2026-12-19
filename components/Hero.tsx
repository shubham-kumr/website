"use client";

import { useRef } from "react";
import { gsap, useGSAP, onIntro } from "@/lib/gsap";
import { SITE } from "@/lib/site";
import Shader from "@/components/Shader";
import Clock from "@/components/Clock";

// Comic pages revealed through the name on hover (files in public/comics)
const COMICS = Array.from({ length: 9 }, (_, i) => `/comics/comic-${i + 1}.jpg`);

function Chars({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`relative inline-flex overflow-hidden pb-[0.06em] ${className}`} aria-label={text} role="text">
      {text.split("").map((c, i) => (
        <span key={i} data-char className="inline-block" style={{ transform: "translateY(110%)" }} aria-hidden="true">
          {c}
        </span>
      ))}
      {/* Same letters filled with comic art; only visible in a spotlight around the cursor */}
      <span data-comic aria-hidden="true" className="comic-fill pointer-events-none absolute inset-0 inline-flex pb-[0.06em]">
        {text.split("").map((c, i) => (
          <span key={i} className="inline-block">
            {c}
          </span>
        ))}
      </span>
    </span>
  );
}

const CONTACTS = [
  { label: "GitHub", href: SITE.socials.find((x) => x.label === "GitHub")!.href },
  { label: "LinkedIn", href: SITE.socials.find((x) => x.label === "LinkedIn")!.href },
  { label: "Email", href: `mailto:${SITE.email}` },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Built now (so selectors resolve inside this component), played after the preloader
      const tl = gsap.timeline({ paused: true });
      tl.to("[data-char]", { yPercent: 0, y: 0, duration: 1.3, ease: "expo.out", stagger: 0.045 })
        .from("[data-fade]", { opacity: 0, y: 20, duration: 1, ease: "power3.out", stagger: 0.08, immediateRender: true }, 0.5)
        .from("[data-shader]", { opacity: 0, scale: 1.15, duration: 2.2, ease: "power2.out", immediateRender: true }, 0);
      const off = onIntro(() => tl.play());

      // Scroll: the name drifts apart and sinks back as the page moves on
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-line='1']", { xPercent: -6, ease: "none", scrollTrigger: st });
      gsap.to("[data-line='2']", { xPercent: 5, ease: "none", scrollTrigger: st });
      gsap.to("[data-name]", { yPercent: 40, opacity: 0.15, ease: "none", scrollTrigger: st });
      return off;
    },
    { scope: root },
  );

  // Comic reveal: spotlight follows the cursor over the name, pages flip while hovering
  const name = useRef<HTMLHeadingElement>(null);
  const flip = useRef<ReturnType<typeof setInterval> | null>(null);
  const page = useRef(0);

  const setPage = (n: number) => {
    page.current = n % COMICS.length;
    name.current?.style.setProperty("--comic", `url(${COMICS[page.current]})`);
  };
  const onEnter = () => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    // preload so flips are instant
    COMICS.forEach((src) => (new Image().src = src));
    setPage(page.current + 1);
    name.current?.classList.add("is-comic");
    flip.current = setInterval(() => setPage(page.current + 1), 900);
  };
  const onMove = (e: React.PointerEvent) => {
    name.current?.querySelectorAll<HTMLElement>("[data-comic]").forEach((el) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  };
  const onLeave = () => {
    name.current?.classList.remove("is-comic");
    if (flip.current) clearInterval(flip.current);
  };

  return (
    <section ref={root} id="top" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pt-20">
      <div data-shader className="absolute inset-0">
        <Shader />
      </div>

      <div className="relative z-10 px-4 pb-6 sm:px-8 sm:pb-8">
        <div className="flex items-start justify-between gap-6 text-[clamp(13px,0.677vw,19px)] sm:text-[clamp(15px,0.781vw,22px)] text-fg/80" data-fade>
          <p className="max-w-[max(300px,15.62vw)] leading-[1.5]">
            Designing interfaces that feel <span className="font-serif text-[1.25em] italic text-fg">obvious</span>, and building them, pixel to production.
          </p>
          <Clock className="text-right" />
        </div>

        <h1
          ref={name}
          data-name
          data-cursor-hide
          onPointerEnter={onEnter}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          className="mt-[min(1.5rem,3svh)] select-none font-display font-semibold uppercase leading-[0.8] tracking-[-0.045em] text-fg">
          <span data-line="1" className="block text-[min(16vw,26svh)] sm:text-[min(15.5vw,27svh)]">
            <Chars text={SITE.first} />
          </span>
          <span data-line="2" className="flex items-end justify-end gap-[3vw] text-[min(16vw,26svh)] sm:text-[min(15.5vw,27svh)]">
            <span data-fade className="mb-[2.2vw] hidden whitespace-nowrap font-serif text-[2.4vw] font-normal normal-case italic leading-[1.1] tracking-normal text-fg/80 md:block">
              ( {SITE.role.toLowerCase()} )
            </span>
            <Chars text={SITE.last} />
          </span>
        </h1>

        <div className="mt-6 flex items-center border-t border-fg/15 pt-4 font-mono text-[clamp(10px,0.521vw,14px)] sm:text-[clamp(11px,0.573vw,16px)] uppercase tracking-[0.16em] text-fg/60" data-fade>
          <span className="flex items-center gap-2 whitespace-nowrap">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-mint" />
            Available<span className="hidden sm:inline"> for work</span>
          </span>
          <ul className="ml-auto flex items-center gap-4 sm:gap-7" aria-label="Find me online">
            {CONTACTS.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="roll-host flex items-center gap-1 text-fg/80 transition-colors hover:text-ember"
                >
                  <span className="roll">
                    <span>{c.label}</span>
                  </span>
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
