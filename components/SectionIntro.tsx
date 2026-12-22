import type { ReactNode } from "react";

/** Opens a home page section: a changing sentence (`title` is what screen readers get) and one line about it. */
export default function SectionIntro({ title, sentence, children }: { title: string; sentence: ReactNode; children: ReactNode }) {
  return (
    <header className="flex flex-col items-center pb-[clamp(44px,8svh,84px)] pt-[clamp(116px,18svh,180px)] text-center">
      <h2 className="whitespace-nowrap text-[clamp(18px,calc((100vw-24px)/14),44px)] font-medium leading-[1.6] tracking-[-0.035em] text-muted md:text-[clamp(20px,min(calc((100vw-80px)/20),9svh),74px)]">
        <span className="sr-only">{title}</span>
        <span aria-hidden="true" className="block">{sentence}</span>
      </h2>
      <p className="mt-[clamp(20px,4svh,40px)] max-w-[42ch] text-balance text-[clamp(18px,1.55vw,27px)] leading-[1.45] text-muted">{children}</p>
    </header>
  );
}
