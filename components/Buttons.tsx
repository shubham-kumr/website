"use client";

import type { MouseEvent } from "react";
import { ScrambleLabel } from "@/components/Scramble";

/*
 * The two pill buttons shared by the landing section and the footer, so the
 * page opens and closes with the same actions. Labels scramble on hover;
 * the buttons themselves never move or change size.
 */

const base =
  "group flex items-center rounded-full font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";
const regular = "h-14 text-[clamp(16px,0.94vw,19px)]";

type LinkProps = { href: string; text: string; onClick?: (e: MouseEvent) => void; external?: boolean };

const linkAttrs = ({ href, onClick, external }: LinkProps) => ({
  href,
  onClick,
  ...(external ? { target: "_blank", rel: "noopener noreferrer" } : {}),
});

export type Look = { text: string; arrow?: "right" | "down"; size?: "sm" | "lg" };

const SIZES = {
  sm: "h-11 gap-3 whitespace-nowrap pl-5 pr-1.5 text-[15px]",
  md: `${regular} gap-5 pl-7 pr-1.5`,
  lg: "h-16 gap-5 pl-9 pr-1.5 text-[clamp(17px,1.15vw,21px)]",
};
const DOTS = { sm: "h-8 w-8", md: "h-11 w-11", lg: "h-13 w-13" };

const primary = (size: keyof typeof SIZES = "md") =>
  `${base} ${SIZES[size]} relative overflow-hidden bg-fg text-bg ring-1 ring-fg transition-colors duration-500 hover:text-[#0a0a0a]`;

/** Inside of the main action: the green dot that grows to fill the pill, the label and the sliding arrow. */
function PrimaryInside({ text, arrow, size }: Look) {
  const dot = DOTS[size ?? "md"];
  const path = arrow === "down" ? "M12 5v14M6 13l6 6 6-6" : "M5 12h14M13 6l6 6-6 6";
  const slide = arrow === "down" ? ["group-hover:translate-y-8", "-translate-y-8 group-hover:translate-y-0"] : ["group-hover:translate-x-8", "-translate-x-8 group-hover:translate-x-0"];
  return (
    <>
      <span
        aria-hidden="true"
        className={`absolute right-1.5 top-1.5 ${dot} rounded-full bg-signal transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-[9]`}
      />
      <ScrambleLabel key={text} text={text} />
      <span aria-hidden="true" className={`relative grid ${dot} place-items-center overflow-hidden rounded-full text-[#0a0a0a]`}>
        <svg viewBox="0 0 24 24" className={`h-5 w-5 transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] ${slide[0]}`} fill="none" stroke="currentColor" strokeWidth="2">
          <path d={path} />
        </svg>
        <svg viewBox="0 0 24 24" className={`absolute h-5 w-5 transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] ${slide[1]}`} fill="none" stroke="currentColor" strokeWidth="2">
          <path d={path} />
        </svg>
      </span>
    </>
  );
}

/** Main action: black pill whose green dot grows to fill it, arrow sliding through. */
export function PrimaryButton(props: LinkProps & Look) {
  return (
    <a {...linkAttrs(props)} className={primary(props.size)}>
      <PrimaryInside text={props.text} arrow={props.arrow} size={props.size} />
    </a>
  );
}

/** The same main action as a form's submit button. */
export function SubmitButton({ text, disabled }: { text: string; disabled?: boolean }) {
  return (
    <button type="submit" disabled={disabled} className={`${primary()} cursor-pointer disabled:cursor-default disabled:opacity-60`}>
      <PrimaryInside text={text} />
    </button>
  );
}

/** Second action: outline pill with a pulsing dot and a small tag. */
export function SecondaryButton(props: LinkProps & { tag?: string }) {
  return (
    <a {...linkAttrs(props)} className={`${base} ${regular} gap-3 border border-fg/25 pl-6 ${props.tag ? "pr-2.5" : "pr-6"} text-fg transition-colors duration-500 hover:border-fg hover:bg-fg/[0.06]`}>
      <span aria-hidden="true" className="pulse-dot h-2 w-2 rounded-full bg-signal" />
      <ScrambleLabel text={props.text} />
      {props.tag && (
        <span className="rounded-full bg-fg/10 px-3 py-1.5 text-[13px] text-fg/75 transition-colors duration-500 group-hover:bg-accent group-hover:text-bg">{props.tag}</span>
      )}
    </a>
  );
}
