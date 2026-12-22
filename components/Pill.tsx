"use client";

import { Sticker } from "@/components/Face";
import { ScrambleText } from "@/components/Scramble";
import { STICKERS } from "@/lib/stickers";

/*
 * A word in a pill with its sticker, used inside sentences and as a label. When
 * the text changes it scrambles and the sticker comes in again with `motion`.
 * The three looks go from idea to finished: dashed, soft, solid.
 */

const LOOKS = {
  dashed: "border-dashed border-fg/35 text-fg",
  soft: "border-transparent bg-fg/[0.07] text-fg",
  solid: "border-fg bg-fg text-bg",
};
export type Look = keyof typeof LOOKS;

export default function Pill({ sticker, text, look, motion, className = "relative -top-[0.09em]" }: { sticker?: string; text: string; look: Look; motion?: "swap-in" | "fix-up" | "ship-in"; className?: string }) {
  return (
    <span className={`${className} inline-flex items-center gap-[0.22em] whitespace-nowrap rounded-[0.42em] border-2 py-[0.1em] ${sticker ? "pl-[0.22em]" : "pl-[0.36em]"} pr-[0.36em] align-middle leading-[1.15] ${LOOKS[look]}`}>
      {sticker && (
        <span aria-hidden="true" className="block h-[0.95em] w-[0.95em] shrink-0">
          <span key={text} className={`${motion ?? ""} block`}>
            <Sticker {...STICKERS.find((s) => s.name === sticker)!} />
          </span>
        </span>
      )}
      <ScrambleText text={text} />
    </span>
  );
}
