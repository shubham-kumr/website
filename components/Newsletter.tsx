"use client";

import { useState, type FormEvent } from "react";
import Blank, { control } from "@/components/Blank";
import { SubmitButton } from "@/components/Buttons";
import Pill from "@/components/Pill";
import { send } from "@/lib/send";
import { SITE } from "@/lib/site";
import { useTurns } from "@/lib/useTurns";

/*
 * Above the footer on every page: a sentence to complete that signs the visitor
 * up for offers and updates. Sign-ups are posted to SITE.newsletter, or to
 * SITE.form while that is empty. With neither set it says sign-up isn't open.
 */

const TOPICS = [
  { sticker: "cart", text: "exciting offers" },
  { sticker: "mail", text: "new updates" },
];
const EMPTY = { email: "", phone: "" };
const NOTES = {
  idle: "",
  sending: "",
  sent: "You're on the list, thank you.",
  closed: `Sign-up isn't open yet, so nothing was saved. Write to ${SITE.email} and I'll add you.`,
  error: "That didn't go through, and your details are still here. Please try again.",
};

export default function Newsletter() {
  const { now } = useTurns(TOPICS.length);
  const [values, setValues] = useState(EMPTY);
  const [status, setStatus] = useState<keyof typeof NOTES>("idle");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const url = SITE.newsletter || SITE.form;
    if (!url) return setStatus("closed");
    setStatus("sending");
    try {
      await send(url, { about: "Newsletter sign-up", ...values });
      setValues(EMPTY);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="updates" aria-labelledby="updates-title" className="font-footer px-5 py-[clamp(88px,15svh,170px)] text-center sm:px-10">
      <h2 id="updates-title" className="sr-only">Get offers and updates</h2>
      <form onSubmit={submit} className="mx-auto flex max-w-[1280px] flex-col items-center">
        <div className="w-full text-[clamp(24px,calc((100vw-24px)/13),44px)] font-medium leading-[1.6] tracking-[-0.035em] text-muted md:text-[clamp(20px,min(calc((100vw-80px)/20),9svh),74px)]">
          <span aria-hidden="true" className="block whitespace-nowrap">
            Send me <Pill {...TOPICS[now]} look="solid" motion="swap-in" />
          </span>
          <span className="block">
            at{" "}
            {/* A long address gets smaller instead of being cut off on a phone */}
            <span style={{ fontSize: `clamp(16px, calc((100vw - 64px) / ${Math.max(values.email.length, 1) * 0.56}), 1em)` }}>
              <Blank value={values.email} placeholder="your email">
                <input aria-label="Your email" type="email" required autoComplete="email" placeholder="your email" value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} className={control} />
              </Blank>
            </span>
          </span>
        </div>
        <div className="mt-5 w-full text-[clamp(18px,1.55vw,27px)] leading-[1.6] text-muted">
          and text me on{" "}
          <Blank value={values.phone} placeholder="phone (optional)">
            <input
              aria-label="Your phone number (optional)"
              type="tel"
              autoComplete="tel"
              pattern="[+0-9 \(\)\-]{7,20}"
              title="A phone number, such as +91 98765 43210"
              placeholder="phone (optional)"
              value={values.phone}
              onChange={(e) => setValues({ ...values, phone: e.target.value })}
              className={control}
            />
          </Blank>
        </div>
        <div className="mt-9">
          <SubmitButton text={status === "sending" ? "Sending…" : "Sign me up"} disabled={status === "sending"} />
        </div>
        <p role="status" className="mt-5 max-w-[52ch] text-[16px] leading-[1.45] empty:hidden">{NOTES[status]}</p>
        <p className="mt-5 max-w-[46ch] text-balance text-[15px] leading-[1.5] text-muted">
          Add your phone only if you want texts too. To stop at any time, write to {SITE.email}.
        </p>
      </form>
    </section>
  );
}
