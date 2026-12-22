"use client";

import { useEffect, useState } from "react";
import { CALL_URL, openBooking } from "@/components/Booking";
import { PrimaryButton } from "@/components/Buttons";
import { Sticker } from "@/components/Face";
import { SHOW_WORK } from "@/components/NavMenu";
import { ScrambleLabel, ScrambleText } from "@/components/Scramble";
import { reduced } from "@/lib/gsap";
import { STICKERS } from "@/lib/stickers";

/*
 * The landing section: one sentence, the offer and two actions, centred. The
 * two pills act out the sentence: "new things" is a dashed blueprint, "what
 * already exists" is solid and its sticker starts grey and crooked, then gets
 * straightened and coloured in. Sticker and words change together.
 */

type Pair = { sticker: string; text: string };
const NEW: Pair[] = [
  { sticker: "rocket", text: "new things" },
  { sticker: "lightbulb", text: "fresh ideas" },
  { sticker: "robot", text: "smart tools" },
  { sticker: "palette", text: "bold designs" },
  { sticker: "flask", text: "experiments" },
];
const EXISTING: Pair[] = [
  { sticker: "laptop", text: "what already exists" },
  { sticker: "globe", text: "slow websites" },
  { sticker: "phone", text: "mobile layouts" },
  { sticker: "monitor", text: "outdated pages" },
];
const art = (name: string) => STICKERS.find((s) => s.name === name)!;

const pill = "relative -top-[0.09em] inline-flex items-center gap-[0.22em] whitespace-nowrap rounded-[0.42em] border-2 py-[0.1em] pl-[0.22em] pr-[0.36em] align-middle leading-[1.15] text-fg";
const icon = "block h-[0.95em] w-[0.95em] shrink-0";

export default function Hero() {
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    if (reduced()) return;
    const id = setInterval(() => {
      if (!document.hidden) setTurn((t) => t + 1);
    }, 4200);
    return () => clearInterval(id);
  }, []);

  const made = NEW[turn % NEW.length];
  const fixed = EXISTING[turn % EXISTING.length];

  return (
    <section id="top" className="font-footer relative z-10 flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-bg px-5 py-24 text-center sm:px-10">
      <h1 className="text-[clamp(20px,min(calc((100vw-40px)/12.4),4vw+10px,9svh),88px)] font-medium leading-[1.6] tracking-[-0.035em] text-muted">
        {/* Screen readers get one steady sentence */}
        <span className="sr-only">{`I enjoy building ${NEW[0].text} and improving ${EXISTING[0].text}.`}</span>
        <span aria-hidden="true" className="rise block">
          I enjoy building{" "}
          <span className={`${pill} border-dashed border-fg/35`}>
            <span className={icon}>
              <span key={turn} className="swap-in block">
                <Sticker {...art(made.sticker)} />
              </span>
            </span>
            <ScrambleText text={made.text} />
          </span>
        </span>{" "}
        <span aria-hidden="true" className="rise block" style={{ animationDelay: "90ms" }}>
          and improving{" "}
          <span className="whitespace-nowrap">
            <span className={`${pill} border-transparent bg-fg/[0.07]`}>
              <span className={icon}>
                <span key={turn} className="fix-up block">
                  <Sticker {...art(fixed.sticker)} />
                </span>
              </span>
              <ScrambleText text={fixed.text} />
            </span>
            .
          </span>
        </span>
      </h1>

      <p className="mt-[clamp(24px,5svh,48px)] max-w-[40ch] text-balance text-[clamp(17px,1.35vw,24px)] leading-[1.45] text-muted">
        I design and build fast websites for small businesses and startups, made to get people in touch with you.
      </p>

      <div className="mt-[clamp(24px,5svh,48px)] flex flex-wrap justify-center gap-3 sm:gap-4">
        <PrimaryButton href={CALL_URL} onClick={openBooking} text="Book a free call" />
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event(SHOW_WORK))}
          className="flex h-14 cursor-pointer items-center rounded-full border border-fg/25 px-7 text-[clamp(16px,0.94vw,19px)] font-medium transition-colors duration-500 hover:border-fg hover:bg-fg/[0.06] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <ScrambleLabel text="See my work" />
        </button>
      </div>
    </section>
  );
}
