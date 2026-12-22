"use client";

import BookButton from "@/components/BookButton";
import Pill, { type Look } from "@/components/Pill";
import SectionIntro from "@/components/SectionIntro";
import { PACKAGES } from "@/lib/site";
import { useTurns } from "@/lib/useTurns";

/*
 * The top of the pricing section: one sentence that takes turns through the
 * packages, and the packages themselves as three cards in the hero pills'
 * three looks. Pointing at a card puts it in the sentence.
 */

const CARDS: { look: Look; card: string }[] = [
  { look: "dashed", card: "border-2 border-dashed border-fg/30" },
  { look: "soft", card: "border-2 border-transparent bg-fg/[0.07]" },
  { look: "solid", card: "flip border-2 border-bg bg-bg" },
];

export default function Packages() {
  const { now, point } = useTurns(PACKAGES.length);

  return (
    <>
      <SectionIntro
        title="Pricing"
        sentence={
          <>
            Get <Pill sticker={PACKAGES[now].icon} text={`a ${PACKAGES[now].name.toLowerCase()}`} look={CARDS[now].look} motion="swap-in" />,
            <br />
            ready in <Pill text={PACKAGES[now].time} look="soft" />.
          </>
        }
      >
        Pick the closest fit. You get a clear plan and price on a free call, with no obligation.
      </SectionIntro>

      <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
        {PACKAGES.map((p, i) => (
          <section
            key={p.name}
            {...point(i)}
            className={`flex flex-col rounded-[32px] p-7 text-fg sm:p-9 ${CARDS[i].card}`}
          >
            <h3 className="text-[clamp(30px,2.5vw,40px)] font-medium leading-[1.1] tracking-[-0.035em]">{p.name}</h3>
            <p className="mt-2 text-[17px] leading-[1.45] text-muted">{p.for}</p>
            <p className="mt-8 text-[24px] font-medium leading-[1.2] tracking-[-0.02em]">{p.price || "Get a quote"}</p>
            <p className="mt-1 text-[17px] text-muted">Ready in {p.time}</p>
            <ul className="mb-10 mt-8 flex flex-col gap-3 text-[17px] leading-[1.4]">
              {p.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                    <path d="m5 12.500 4.500 4.500L19 7.500" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex">
              <BookButton text="Book a free call" type={p.name} />
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
