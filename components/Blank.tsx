import type { ReactNode } from "react";

/* A gap to fill in inside a sentence: a dashed pill until it is filled in, then a solid one, like the hero's two pills */
const blank = "relative inline-block max-w-full rounded-[0.42em] border-2 align-middle leading-[1.2] text-fg transition-colors duration-300 hover:border-fg/60 focus-within:border-solid focus-within:!border-fg";
const look = (filled: boolean) => (filled ? "border-transparent bg-fg/[0.07]" : "border-dashed border-fg/35");
const pad = "px-[0.36em] py-[0.12em]";
// Taken out of the layout, or the browser's default field width would stretch the pill
export const control = `${pad} absolute inset-0 h-full w-full appearance-none bg-transparent outline-none placeholder:text-muted/60`;

/** Grows with what is typed: an invisible copy of the text sets the size. */
export default function Blank({ value, placeholder, wrap, children }: { value: string; placeholder: string; wrap?: boolean; children: ReactNode }) {
  return (
    <span className={`${blank} ${look(!!value.trim())}`}>
      <span aria-hidden="true" className={`${pad} invisible block overflow-hidden ${wrap ? "whitespace-pre-wrap break-words" : "whitespace-pre"}`}>
        {(value || placeholder) + (wrap && value.endsWith("\n") ? " " : "")}
      </span>
      {children}
    </span>
  );
}
