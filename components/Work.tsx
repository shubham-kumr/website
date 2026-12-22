"use client";

import Image from "next/image";
import Pill from "@/components/Pill";
import SectionIntro from "@/components/SectionIntro";
import { WORK } from "@/lib/site";
import { useTurns } from "@/lib/useTurns";

/* The home page's work section: a sentence that takes turns through the projects in lib/site.ts, and the projects. */

const link = "inline-flex h-12 items-center rounded-full px-5 text-[16px] font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

export default function Work() {
  const { now, point } = useTurns(WORK.projects.length);
  const p = WORK.projects[now];
  return (
    <section id="work" className="font-footer mx-auto max-w-[1360px] px-5 sm:px-10">
      <SectionIntro
        title="Work"
        sentence={
          <>
            {WORK.lead} <Pill sticker={p.icon} text={p.title} look="solid" motion="ship-in" />,
            <br />
            <Pill text={p.kind} look="soft" /> {WORK.tail}
          </>
        }
      >
        {WORK.about}
      </SectionIntro>

      <div className="grid gap-x-5 gap-y-14 md:grid-cols-2 md:gap-y-20">
        {WORK.projects.map((p, i) => (
          <article key={p.title} {...point(i)} className="group flex flex-col">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[32px] bg-bg-2 ring-1 ring-line">
              <Image src={p.image} alt={`${p.title} website`} fill sizes="(min-width: 1360px) 630px, (min-width: 768px) 50vw, 100vw" className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(.2,.9,.2,1)] group-hover:scale-[1.03]" />
            </div>
            <h3 className="mt-6 text-[clamp(30px,2.5vw,40px)] font-medium leading-[1.1] tracking-[-0.035em]">{p.title}</h3>
            <p className="mb-6 mt-4 max-w-[50ch] text-[18px] leading-[1.5]">{p.summary}</p>
            <div className="mt-auto flex flex-wrap gap-3">
              <a href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${p.title}`} className={`${link} bg-fg text-bg hover:bg-signal hover:text-[#0a0a0a]`}>
                Visit site
              </a>
              <a href={p.code} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} code`} className={`${link} border border-fg/25 hover:border-fg hover:bg-fg/[0.06]`}>
                View code
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
