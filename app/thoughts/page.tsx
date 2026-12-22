import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { SITE, THOUGHTS } from "@/lib/site";

export const metadata: Metadata = {
  title: `Thoughts — ${SITE.name}`,
  description: "Notes on designing and building websites.",
};

export default function ThoughtsPage() {
  return (
    <main className="font-footer mx-auto max-w-[900px] px-5 sm:px-10">
      <PageHeader title="Thoughts" alone={!THOUGHTS.length}>
        {THOUGHTS.length ? "Notes on designing and building websites." : "Nothing here yet. The first one is on its way."}
      </PageHeader>
      <ul className="not-empty:pb-[clamp(72px,12svh,140px)]">
        {THOUGHTS.map((t) => (
          <li key={t.href} className="border-b border-line first:border-t">
            <a href={t.href} target="_blank" rel="noopener noreferrer" className="flex items-baseline justify-between gap-6 py-6 transition-colors duration-200 hover:text-muted focus-visible:outline-2 focus-visible:outline-accent">
              <span className="text-[clamp(22px,2.2vw,32px)] font-medium leading-[1.2] tracking-[-0.025em]">{t.title}</span>
              <span className="shrink-0 text-[16px] text-muted">{t.date}</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
