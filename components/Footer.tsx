"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { SITE } from "@/lib/site";
import Scramble from "@/components/Scramble";
import { CALL_URL, openBooking } from "@/components/Booking";
import { PrimaryButton, SecondaryButton } from "@/components/Buttons";
import StickerDrop from "@/components/StickerDrop";

const parts = { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit" } as const;
const time24 = new Intl.DateTimeFormat("en-GB", { ...parts, hour12: false });
const time12 = new Intl.DateTimeFormat("en-US", { ...parts, hour12: true });

/**
 * Live clock in India Standard Time; renders after mount to avoid a hydration
 * mismatch. Clicking it switches between 24 and 12 hours, and that is remembered.
 */
function Clock() {
  const [now, setNow] = useState<Date | null>(null);
  const [h12, setH12] = useState(false);
  useEffect(() => {
    const restore = () => {
      try {
        setH12(localStorage.getItem("clock") === "12");
      } catch {
        // Storage can be blocked; start with 24 hours
      }
    };
    const tick = () => setNow(new Date());
    restore();
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const toggle = () => {
    setH12(!h12);
    try {
      localStorage.setItem("clock", h12 ? "24" : "12");
    } catch {
      // The clock still changes for this visit
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={h12}
      aria-label="12-hour clock"
      title={h12 ? "Switch to 24-hour" : "Switch to 12-hour"}
      className="-my-2 cursor-pointer rounded-full px-4 py-2 font-dots text-[clamp(21px,1.5vw,29px)] font-black leading-none tabular-nums text-fg transition-colors duration-200 [font-variation-settings:'ROND'_100] hover:bg-fg/[0.06] focus-visible:outline-2 focus-visible:outline-accent"
    >
      {now ? (h12 ? time12 : time24).format(now) : "--:--:--"} IST
    </button>
  );
}

export default function Footer() {
  const root = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLElement>(null);
  // When the footer fits the screen it sits fixed underneath the page and is
  // revealed as the page scrolls away; otherwise it simply scrolls in.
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
      gsap.from("[data-rise]", {
        yPercent: -25,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true },
      });
    },
    { scope: root },
  );

  // The email link opens the visitor's mail app and also copies the address,
  // so it still works for people who use webmail.
  const [toast, setToast] = useState(false);
  const onEmail = () => {
    navigator.clipboard?.writeText(SITE.email).catch(() => {});
    setToast(true);
    setTimeout(() => setToast(false), 3200);
  };

  const mail = `mailto:${SITE.email}?subject=${encodeURIComponent("New website project")}`;

  return (
    <div
      ref={root}
      id="contact"
      className="relative"
      style={reveal ? { height: h ?? "100svh", clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" } : undefined}
    >
      <footer
        ref={inner}
        className={`${reveal ? "fixed bottom-0 left-0" : "relative"} font-footer flex min-h-[100svh] w-full flex-col items-center justify-between bg-bg-deep px-5 pb-28 pt-20 text-center sm:px-10`}
      >
        <div data-rise className="flex flex-1 flex-col items-center justify-center">
          <p className="mb-[clamp(10px,2.5svh,28px)] text-[clamp(16px,1vw,20px)] text-muted">Still here?</p>
          <h2 className="whitespace-nowrap text-[clamp(min(44px,calc((100vw-40px)/7.6)),min(7vw,12svh),132px)] font-medium leading-[1] tracking-[-0.035em]">
            Let&rsquo;s work on your
            <span className="flex items-center justify-center gap-[0.35em]">
              next
              <svg viewBox="0 0 88 56" className="h-[0.55em] w-[0.86em] shrink-0 text-accent" aria-hidden="true">
                <path d="M88 28 60 56l-6-6 18-18H0v-8h72L54 6l6-6z" fill="currentColor" />
              </svg>
              <Scramble words={["website", "app", "idea"]} className="text-left" />
            </span>
          </h2>

          <div className="mt-[clamp(20px,5svh,56px)] flex flex-wrap justify-center gap-3 sm:gap-4">
            <PrimaryButton href={mail} onClick={onEmail} text="Email Me" />
            <SecondaryButton href={CALL_URL} onClick={openBooking} text="Book a Call" tag="Free" />
          </div>
        </div>

        <div data-rise className="flex flex-col items-center gap-[clamp(8px,2svh,24px)] pt-[clamp(20px,5svh,64px)] text-[clamp(15px,0.83vw,18px)] leading-[1.5] text-fg/75">
          <address className="not-italic">
            <span className="text-fg">{SITE.name}</span>
            <br />
            {SITE.role}
            <br />
            Websites for small businesses &amp; startups
            <br />
            Based in {SITE.location}
          </address>

          <Clock />
        </div>

        <p className="mt-[clamp(8px,2svh,24px)] self-start pr-20 text-left text-[13px] text-muted sm:absolute sm:bottom-28 sm:left-10 sm:mt-0">
          © {SITE.year} {SITE.name} · v{SITE.version}
        </p>

        {/* Lands in the empty strip left by the footer's bottom padding */}
        <StickerDrop />

        <div
          role="status"
          className={`pointer-events-none fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-fg px-5 py-3 text-[15px] font-medium text-bg shadow-2xl transition-all duration-500 ${
            toast ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          {toast ? `Opening your mail app — ${SITE.email} is also copied ✓` : ""}
        </div>
      </footer>
    </div>
  );
}
