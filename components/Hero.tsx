"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import BookButton from "@/components/BookButton";
import { Sticker } from "@/components/Face";
import { ScrambleLabel, ScrambleText } from "@/components/Scramble";
import { reduced } from "@/lib/gsap";
import { STICKERS } from "@/lib/stickers";

/*
 * The landing section: one sentence, the offer and two actions, centred. The
 * three pills act the sentence out and look more finished each time: building
 * is a dashed blueprint, improving is a soft pill whose sticker is repaired
 * from grey to colour, shipping is solid and its sticker drives in. Stickers
 * and words change together.
 */

type Pair = { sticker: string; text: string };
const NEW: Pair[] = [
  { sticker: "chip", text: "systems" },
  { sticker: "lightbulb", text: "ideas" },
  { sticker: "flask", text: "experiments" },
];
const EXISTING: Pair[] = [
  { sticker: "palette", text: "design" },
  { sticker: "phone", text: "interfaces" },
  { sticker: "brain", text: "skills" },
];
const SHIPPED: Pair[] = [
  { sticker: "package", text: "products" },
  { sticker: "globe", text: "websites" },
  { sticker: "robot", text: "apps" },
];
const art = (name: string) => STICKERS.find((s) => s.name === name)!;

const pill = "relative -top-[0.09em] inline-flex items-center gap-[0.22em] whitespace-nowrap rounded-[0.42em] border-2 py-[0.1em] pl-[0.22em] pr-[0.36em] align-middle leading-[1.15]";
const icon = "block h-[0.95em] w-[0.95em] shrink-0";

function Pill({ words, turn, look, motion }: { words: Pair[]; turn: number; look: string; motion: string }) {
  const { sticker, text } = words[turn % words.length];
  return (
    <span className={`${pill} ${look}`}>
      <span className={icon}>
        <span key={turn} className={`${motion} block`}>
          <Sticker {...art(sticker)} />
        </span>
      </span>
      <ScrambleText text={text} />
    </span>
  );
}

export default function Hero() {
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    if (reduced()) return;
    const id = setInterval(() => {
      if (!document.hidden) setTurn((t) => t + 1);
    }, 4200);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className="font-footer relative z-10 flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-bg px-5 py-24 text-center sm:px-10">
      <h1 className="whitespace-nowrap text-[clamp(18px,calc((100vw-24px)/13.6),44px)] md:text-[clamp(20px,min(calc((100vw-80px)/23.5),9svh),74px)] font-medium leading-[1.6] tracking-[-0.035em] text-muted">
        {/* Screen readers get one steady sentence */}
        <span className="sr-only">{`I enjoy building ${NEW[0].text}, improving ${EXISTING[0].text} and shipping ${SHIPPED[0].text}.`}</span>
        {/* Two lines; on phones that would be tiny, so there each part gets its own */}
        <span aria-hidden="true" className="rise block">
          I enjoy building <Pill words={NEW} turn={turn} look="border-dashed border-fg/35 text-fg" motion="swap-in" />,
          <br className="md:hidden" /> improving <br className="max-md:hidden" />
          <Pill words={EXISTING} turn={turn} look="border-transparent bg-fg/[0.07] text-fg" motion="fix-up" />
          <br className="md:hidden" /> and shipping <Pill words={SHIPPED} turn={turn} look="border-fg bg-fg text-bg" motion="ship-in" />.
        </span>
      </h1>

      <p className="mt-[clamp(24px,5svh,48px)] max-w-[40ch] text-balance text-[clamp(18px,1.55vw,27px)] leading-[1.45] text-muted">
        I design and build fast websites for small businesses and startups, made to get people in touch with you.
      </p>

      <div className="mt-[clamp(24px,5svh,48px)] flex flex-wrap justify-center gap-3 sm:gap-4">
        <BookButton text="Book a free call" />
        <Link
          href="/work"
          className="flex h-14 items-center rounded-full border border-fg/25 px-7 text-[clamp(16px,0.94vw,19px)] font-medium transition-colors duration-500 hover:border-fg hover:bg-fg/[0.06] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <ScrambleLabel text="See my work" />
        </Link>
      </div>
    </section>
  );
}
