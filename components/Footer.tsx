"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { NAV, SITE } from "@/lib/site";
import Magnetic from "@/components/Magnetic";

function HopText({ text }: { text: string }) {
  const hop = (e: React.PointerEvent<HTMLSpanElement>) => {
    gsap.fromTo(e.currentTarget, { y: 0 }, { y: "-0.18em", duration: 0.25, ease: "power2.out", yoyo: true, repeat: 1 });
  };
  return (
    <span aria-label={text} role="text" className="flex flex-wrap gap-x-[0.25em]">
      {text.split(" ").map((word, wi) => (
        <span key={wi} aria-hidden="true" className="whitespace-nowrap">
          {word.split("").map((c, i) => (
            <span key={i} className="inline-block transition-colors duration-300 hover:text-ember" onPointerEnter={hop}>
              {c}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

export default function Footer() {
  const root = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const inner = useRef<HTMLElement>(null);
  // The footer is as tall as its content. When it fits the screen it sits fixed
  // underneath the page and is revealed as the page scrolls away; when it is
  // taller than the screen (landscape phones) it simply scrolls in normally.
  const [h, setH] = useState<number | null>(null);
  const [reveal, setReveal] = useState(true);
  useEffect(() => {
    const el = inner.current!;
    const measure = () => {
      setH(el.offsetHeight);
      setReveal(el.offsetHeight <= window.innerHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useGSAP(
    () => {
      // Content rises slightly as the footer is uncovered
      gsap.from("[data-rise]", {
        yPercent: -30,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true },
      });
    },
    { scope: root },
  );

  const [toast, setToast] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  };

  // The link opens the visitor's mail app; the address is also copied, so it
  // still works for people who use webmail or have no mail app set up.
  const onEmail = () => {
    navigator.clipboard?.writeText(SITE.email).catch(() => {});
    setToast(true);
    setTimeout(() => setToast(false), 3200);
  };

  return (
    // The wrapper clips a fixed footer, so the page appears to slide up off it
    <div
      ref={root}
      id="contact"
      className="relative"
      style={reveal ? { height: h ?? "100svh", clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" } : undefined}
    >
      <footer
        ref={inner}
        className={`${reveal ? "fixed bottom-0 left-0" : "relative"} flex w-full flex-col gap-[min(7rem,10svh)] bg-[#070708] px-5 pb-6 pt-20 sm:px-10 sm:pt-[min(7rem,12svh)]`}
      >
        <div data-rise className="flex flex-col gap-10">
          <p className="font-serif text-[28px] italic text-muted sm:text-[40px]">Have an idea? Let&apos;s make it real —</p>
          <h2 className="font-display text-[19vw] font-semibold uppercase leading-[0.8] tracking-[-0.05em] sm:text-[15.5vw]">
            <HopText text="Let's talk" />
          </h2>

          <div className="flex flex-wrap items-center gap-4">
            <Magnetic strength={0.3}>
              <a
                href={`mailto:${SITE.email}?subject=${encodeURIComponent("Hello Shubham")}`}
                onClick={onEmail}
                data-cursor-hide
                aria-label={`Email me at ${SITE.email}`}
                className="group relative flex h-12 items-center gap-2.5 overflow-hidden rounded-full border border-ember bg-ember px-6 text-bg transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember sm:h-14 sm:px-7"
              >
                {/* cream fill rises on hover */}
                <span className="absolute inset-0 translate-y-full rounded-full bg-cream transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:translate-y-0" />
                <svg viewBox="0 0 24 24" className="relative h-5 w-5" aria-hidden="true">
                  <rect x="3" y="5.5" width="18" height="13" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  <path d="m4 7.5 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                </svg>
                <span className="relative whitespace-nowrap text-[clamp(14px,0.729vw,20px)] font-semibold sm:text-[clamp(16px,0.833vw,23px)]">Email me</span>
                <span className="relative inline-block transition-transform duration-500 group-hover:rotate-45">↗</span>
              </a>
            </Magnetic>
            <button
              type="button"
              onClick={copy}
              className="flex h-12 items-center rounded-full border border-line px-6 text-[clamp(14px,0.729vw,20px)] text-fg/80 transition-colors hover:border-fg hover:text-fg sm:h-14 sm:px-7 sm:text-[clamp(16px,0.833vw,23px)]"
            >
              {copied ? "Copied to clipboard ✓" : SITE.email}
            </button>
          </div>
        </div>

        <div data-rise className="grid gap-8 border-t border-line pt-6 pr-20 sm:grid-cols-[1fr_auto_auto] sm:gap-16 sm:pr-28">
          <div className="font-mono text-[clamp(11px,0.573vw,16px)] uppercase leading-[1.9] tracking-[0.14em] text-muted">
            © {SITE.year} {SITE.name}
            <br />
            Designed &amp; built by me
          </div>
          <ul className="flex gap-6 text-[clamp(14px,0.729vw,20px)] sm:flex-col sm:gap-1.5">
            {SITE.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="roll-host">
                  <span className="roll">
                    <span>{s.label}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex gap-6 text-[clamp(14px,0.729vw,20px)] sm:flex-col sm:gap-1.5">
            {NAV.slice(0, 3).map((n) => (
              <li key={n.href}>
                <a href={n.href} className="roll-host">
                  <span className="roll">
                    <span>{n.label}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div
          role="status"
          className={`pointer-events-none fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-fg px-5 py-3 text-[clamp(14px,0.729vw,20px)] font-medium text-bg shadow-2xl transition-all duration-500 ${
            toast ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          {toast ? `Opening your mail app — ${SITE.email} is also copied ✓` : ""}
        </div>
      </footer>
    </div>
  );
}
