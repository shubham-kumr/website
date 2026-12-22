"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type MouseEvent } from "react";
import Blank, { control } from "@/components/Blank";
import { SubmitButton } from "@/components/Buttons";
import { Face, FACES } from "@/components/Face";
import { send } from "@/lib/send";
import { PACKAGES, SITE } from "@/lib/site";

/*
 * What every "Book a call" button opens: a full screen that slides up with one
 * big sentence to complete, instead of a form with labels and boxes.
 * It never opens an email app. With SITE.form set, answers are posted there;
 * without it, they are copied for the visitor to send to the address shown.
 */

const SHOW_BOOKING = "show-booking";

/** Opens the form, optionally with a project type already chosen. Works as a link's click handler. */
export function openBooking(e?: MouseEvent, type?: string) {
  e?.preventDefault();
  window.dispatchEvent(new CustomEvent(SHOW_BOOKING, { detail: type }));
}

/** Where a "Book a call" link leads without JavaScript. */
export const CALL_URL = SITE.call || "#contact";

const phrase = (name: string) => `a ${name.toLowerCase()}`;
const TYPES = [...PACKAGES.map((p) => phrase(p.name)), "a website redesign", "some advice first"];
const EMPTY = { name: "", type: phrase(PACKAGES.find((p) => p.featured)?.name ?? PACKAGES[0].name), email: "", message: "" };

type Status = "idle" | "sending" | "sent" | "copied" | "manual" | "error";

export default function Booking() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [values, setValues] = useState(EMPTY);
  const [status, setStatus] = useState<Status>("idle");
  const fill = (key: keyof typeof EMPTY) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { value } = e.target;
    setValues((v) => ({ ...v, [key]: value }));
  };

  useEffect(() => {
    const show = (e: Event) => {
      if (dialog.current!.open) return;
      const type = (e as CustomEvent<string | undefined>).detail;
      if (type) setValues((v) => ({ ...v, type: phrase(type) }));
      setStatus("idle");
      dialog.current!.showModal();
      window.__lenis?.stop();
    };
    window.addEventListener(SHOW_BOOKING, show);
    return () => window.removeEventListener(SHOW_BOOKING, show);
  }, []);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!SITE.form) {
      const body = [`Hi ${SITE.first}, I'm ${values.name}.`, `I need ${values.type}.`, `You can reach me at ${values.email}.`, "", values.message].join("\n").trim();
      try {
        await navigator.clipboard.writeText(body);
        setStatus("copied");
      } catch {
        setStatus("manual");
      }
      return;
    }
    setStatus("sending");
    try {
      await send(SITE.form, values);
      setValues(EMPTY);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const note: Record<Status, string> = {
    idle: "",
    sending: "",
    sent: "Got it, thank you. I'll reply by email.",
    copied: `One step left: your message is copied. Paste it to me at ${SITE.email}.`,
    manual: `One step left: send these details to me at ${SITE.email}.`,
    error: `That didn't go through, and your answers are still here. Try again, or write to ${SITE.email}.`,
  };

  return (
    <dialog
      ref={dialog}
      aria-label="Start a project"
      data-lenis-prevent
      onClose={() => window.__lenis?.start()}
      className="booking dotted font-footer m-0 h-[100dvh] max-h-none w-screen max-w-none overflow-y-auto overscroll-contain bg-bg text-fg"
    >
      <form onSubmit={submit} className="mx-auto flex min-h-full max-w-[1100px] flex-col items-center justify-center px-5 py-20 text-center sm:px-10">
        <span aria-hidden="true" className="mb-5 block h-16 w-16 shrink-0">
          <Face path={FACES[0]} color="#a99bff" delay={-2} />
        </span>
        <div className="w-full text-[clamp(26px,min(4.2vw,7.5svh),58px)] font-medium leading-[1.62] tracking-[-0.03em] text-muted">
          <span className="block">
          Hi {SITE.first}, I&rsquo;m{" "}
          <Blank value={values.name} placeholder="your name">
            <input aria-label="Your name" required autoComplete="name" placeholder="your name" value={values.name} onChange={fill("name")} className={control} />
          </Blank>
          </span>
          <span className="block">
          I need{" "}
          <Blank value={`${values.type} ▾`} placeholder="">
            <select aria-label="What you need" value={values.type} onChange={fill("type")} className={`${control} cursor-pointer`}>
              {TYPES.map((t) => (
                <option key={t} className="bg-bg text-[17px] text-fg">{t}</option>
              ))}
            </select>
            <svg viewBox="0 0 24 24" className="pointer-events-none absolute right-[0.3em] top-1/2 h-[0.55em] w-[0.55em] -translate-y-1/2" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
              <path d="m5 9 7 7 7-7" />
            </svg>
          </Blank>
          </span>
          <span className="block">
          Write to me at{" "}
          <Blank value={values.email} placeholder="your email">
            <input aria-label="Your email" type="email" required autoComplete="email" placeholder="your email" value={values.email} onChange={fill("email")} className={control} />
          </Blank>
          </span>
        </div>

        <div className="mt-6 w-full max-w-[640px] text-[clamp(17px,1.3vw,20px)] leading-[1.45]">
          <Blank value={values.message} placeholder="Anything else? Goals, ideas, a deadline… (optional)" wrap>
            <textarea aria-label="Anything else (optional)" rows={1} placeholder="Anything else? Goals, ideas, a deadline… (optional)" value={values.message} onChange={fill("message")} className={`${control} resize-none overflow-hidden`} />
          </Blank>
        </div>

        <div className="mt-9">
          <SubmitButton text={status === "sending" ? "Sending…" : "Send it"} disabled={status === "sending"} />
        </div>
        <p role="status" className="mt-5 max-w-[52ch] text-[15px] leading-[1.45] empty:hidden">{note[status]}</p>
        {SITE.call && (
        <p className="mt-6 text-[16px] text-muted">
          Rather talk?{" "}
          <a href={SITE.call} target="_blank" rel="noopener noreferrer" className="text-fg underline decoration-fg/30 underline-offset-4 transition-colors duration-200 hover:decoration-fg">
            Book a 20-min call
          </a>
        </p>
        )}
      </form>

      <button
        type="button"
        aria-label="Close"
        onClick={() => dialog.current!.close()}
        className="fixed right-4 top-4 grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-line bg-bg transition-colors duration-200 hover:border-fg focus-visible:outline-2 focus-visible:outline-accent sm:right-8 sm:top-6"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      </button>
    </dialog>
  );
}
