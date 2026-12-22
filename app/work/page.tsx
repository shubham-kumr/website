import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import { FEATURED, OPEN_SOURCE, SHOW, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Work — ${SITE.name}`,
  description: "Websites and apps I designed and built.",
};

const link = "inline-flex h-12 items-center rounded-full px-5 text-[16px] font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

function Links({ live, code }: { live: string; code: string }) {
  return (
    <div className="flex flex-wrap gap-3">
      <a href={live} target="_blank" rel="noopener noreferrer" className={`${link} bg-fg text-bg hover:bg-signal hover:text-[#0a0a0a]`}>
        Visit site
      </a>
      <a href={code} target="_blank" rel="noopener noreferrer" className={`${link} border border-fg/25 hover:border-fg hover:bg-fg/[0.06]`}>
        View code
      </a>
    </div>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2 text-[15px]">
      {items.map((t) => (
        <li key={t} className="rounded-full bg-fg/[0.07] px-3.5 py-1.5">{t}</li>
      ))}
    </ul>
  );
}

export default function WorkPage() {
  if (!SHOW.work) {
    return (
      <main className="font-footer px-5 sm:px-10">
        <PageHeader title="Work" alone>
          Websites and apps I designed and built. They&rsquo;ll be here soon.
        </PageHeader>
      </main>
    );
  }

  return (
    <main className="font-footer mx-auto max-w-[1360px] px-5 pb-[clamp(72px,12svh,140px)] sm:px-10">
      <PageHeader title="Work">
        Websites and apps I designed and built. They&rsquo;re all live, so have a look around.
      </PageHeader>

      <article>
        <div className="grid gap-4 md:grid-cols-[1.6fr_0.462fr] md:gap-6">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] bg-bg-2 ring-1 ring-line">
            <Image src={FEATURED.images.hero} alt={`${FEATURED.title} website on a desktop`} fill preload sizes="(min-width: 1360px) 940px, (min-width: 768px) 70vw, 100vw" className="object-cover object-top" />
          </div>
          <div className="relative hidden aspect-[780/1688] overflow-hidden rounded-[24px] bg-bg-2 ring-1 ring-line md:block">
            <Image src={FEATURED.images.mobile} alt={`${FEATURED.title} website on a phone`} fill sizes="300px" className="object-cover object-top" />
          </div>
        </div>
        <div className="mt-7 grid gap-6 md:grid-cols-2 md:gap-12">
          <div>
            <h2 className="text-[clamp(32px,3.4vw,52px)] font-medium leading-[1.1] tracking-[-0.035em]">{FEATURED.title}</h2>
            <p className="mt-2 text-[17px] text-muted">
              {FEATURED.kind} · {FEATURED.year}
            </p>
          </div>
          <div className="flex flex-col gap-6">
            <p className="max-w-[56ch] text-[18px] leading-[1.55]">{FEATURED.summary}</p>
            <Tags items={FEATURED.did} />
            <Links live={FEATURED.url} code={FEATURED.code} />
          </div>
        </div>
      </article>

      <div className="mt-[clamp(64px,11svh,128px)] grid gap-x-6 gap-y-16 md:grid-cols-2">
        {OPEN_SOURCE.map((p) => (
          <article key={p.title} className="flex flex-col">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] bg-bg-2 ring-1 ring-line">
              <Image src={p.image} alt={`${p.title} screenshot`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" style={{ objectPosition: p.focus }} />
            </div>
            <h2 className="mt-6 text-[clamp(26px,2.4vw,36px)] font-medium leading-[1.15] tracking-[-0.03em]">{p.title}</h2>
            <p className="mt-1 text-[17px] text-muted">{p.kind}</p>
            <p className="mb-5 mt-4 max-w-[52ch] text-[17px] leading-[1.55]">{p.summary}</p>
            <div className="mt-auto flex flex-col gap-6">
              <Tags items={p.tags} />
              <Links live={p.live} code={p.code} />
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
