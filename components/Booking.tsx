"use client";

import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { PACKAGES, SITE } from "@/lib/site";

/*
 * The project form that opens over the page from every "Book a call" button.
 * With SITE.form set, submissions are posted there; without it, the form
 * opens the visitor's own email app with everything filled in.
 */

const SHOW_BOOKING = "show-booking";

/** Opens the form, optionally with a project type already chosen. Works as a link's click handler. */
export function openBooking(e?: MouseEvent, type?: string) {
  e?.preventDefault();
  window.dispatchEvent(new CustomEvent(SHOW_BOOKING, { detail: type }));
}

/** Where a "Book a call" link leads without JavaScript, and the direct route in the form. */
export const CALL_URL = SITE.call || `mailto:${SITE.email}?subject=${encodeURIComponent("Let's book a 20-min call")}`;

const TYPES = [...PACKAGES.map((p) => p.name), "Redesign of my current site", "Not sure yet"];
const DEFAULT_TYPE = PACKAGES.find((p) => p.featured)?.name ?? TYPES[0];

const label = "mb-2 block text-[16px] font-medium text-fg/80";
const field =
  "block w-full rounded-[20px] border border-dashed border-fg/20 bg-bg-2 px-4 text-[17px] text-fg outline-none transition-colors duration-200 placeholder:text-muted/80 hover:border-fg/40 focus:border-solid focus:border-fg";

type Status = "idle" | "sending" | "sent" | "mail" | "error";

export default function Booking() {
  const dialog = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    const show = (e: Event) => {
      if (dialog.current!.open) return;
      const type = (e as CustomEvent<string | undefined>).detail;
      if (type) (form.current!.elements.namedItem("type") as HTMLSelectElement).value = type;
      setStatus("idle");
      dialog.current!.showModal();
      window.__lenis?.stop();
    };
    window.addEventListener(SHOW_BOOKING, show);
    return () => window.removeEventListener(SHOW_BOOKING, show);
  }, []);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const el = e.currentTarget;
    const data = Object.fromEntries(new FormData(el)) as Record<string, string>;
    if (!SITE.form) {
      const body = [`Name: ${data.name}`, `Email: ${data.email}`, `Website: ${data.website || "none yet"}`, `Project: ${data.type}`, "", data.message].join("\n");
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`New project: ${data.type}`)}&body=${encodeURIComponent(body)}`;
      setStatus("mail");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(SITE.form, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error(String(res.status));
      el.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const note: Record<Status, string> = {
    idle: "",
    sending: "",
    sent: "Got it, thank you. I'll reply by email.",
    mail: `Your email app should open with this filled in. Press send there to reach me. If nothing opened, write to ${SITE.email}.`,
    error: `That didn't go through, and your answers are still here. Try again, or write to ${SITE.email}.`,
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="booking-title"
      data-lenis-prevent
      onClose={() => window.__lenis?.start()}
      onPointerDown={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="booking font-footer m-auto max-h-[calc(100svh-24px)] w-[min(1000px,calc(100vw-24px))] max-w-none overflow-y-auto overscroll-contain rounded-[24px] border border-dashed border-fg/20 bg-bg text-fg"
    >
      <div className="relative grid gap-7 p-5 sm:p-7 md:grid-cols-[1fr_1.2fr] md:gap-10">
        <div className="pr-12 md:pr-0">
          <h2 id="booking-title" className="text-[clamp(32px,4.2vw,44px)] leading-[1.06] tracking-[-0.035em]">
            Let&rsquo;s talk about your project.
          </h2>
          <p className="mt-3 max-w-[36ch] text-[17px] leading-[1.5] text-fg/80">Tell me what you need. You&rsquo;ll get a clear plan and price, with no obligation.</p>
        </div>

        <form ref={form} onSubmit={submit} className="flex flex-col gap-5">
          <label>
            <span className={label}>Name</span>
            <input name="name" required autoComplete="name" placeholder="Jane Smith" className={`${field} h-[50px]`} />
          </label>
          <label>
            <span className={label}>Email</span>
            <input name="email" type="email" required autoComplete="email" placeholder="jane@yourcompany.com" className={`${field} h-[50px]`} />
          </label>
          <label>
            <span className={label}>Your company website (if available)</span>
            <input name="website" inputMode="url" autoComplete="url" placeholder="www.yourcompany.com" className={`${field} h-[50px]`} />
          </label>
          <label>
            <span className={label}>Select project type</span>
            <span className="relative block">
              <select name="type" defaultValue={DEFAULT_TYPE} className={`${field} h-[50px] cursor-pointer appearance-none pr-12`}>
                {TYPES.map((t) => (
                  <option key={t} className="bg-bg text-fg">{t}</option>
                ))}
              </select>
              <svg viewBox="0 0 24 24" className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m5 9 7 7 7-7" />
              </svg>
            </span>
          </label>
          <label>
            <span className={label}>Describe your project</span>
            <textarea name="message" required rows={5} placeholder="Goals, features, inspiration, anything relevant…" className={`${field} min-h-[130px] resize-y py-3 leading-[1.45]`} />
          </label>
          <button
            type="submit"
            disabled={status === "sending"}
            className="h-[50px] cursor-pointer rounded-[20px] bg-fg text-[17px] font-medium text-bg transition-opacity duration-200 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-default disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Submit"}
          </button>
          <p role="status" className="text-center text-[15px] leading-[1.45] empty:hidden">{note[status]}</p>
          <p className="pb-1 text-center text-[17px]">
            Prefer to talk first?{" "}
            <a href={CALL_URL} {...(SITE.call ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="underline decoration-fg/30 underline-offset-4 transition-colors duration-200 hover:decoration-fg">
              Book a 20-min call directly
            </a>
          </p>
        </form>

        <button
          type="button"
          aria-label="Close"
          onClick={() => dialog.current!.close()}
          className="absolute right-3 top-3 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-bg transition-colors duration-200 hover:bg-fg/10 focus-visible:outline-2 focus-visible:outline-accent"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
    </dialog>
  );
}
