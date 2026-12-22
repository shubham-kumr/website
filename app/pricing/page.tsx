import type { Metadata } from "next";
import BookButton from "@/components/BookButton";
import PageHeader from "@/components/PageHeader";
import { PACKAGES, PROCESS, SHOW, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Pricing — ${SITE.name}`,
  description: "Landing pages, business websites and custom web apps, with a clear price after a free call.",
};

export default function PricingPage() {
  if (!SHOW.pricing) {
    return (
      <main className="font-footer px-5 sm:px-10">
        <PageHeader title="Pricing" alone>
          Every project is different, so you get a clear plan and price on a free call.
        </PageHeader>
      </main>
    );
  }

  return (
    <main className="font-footer mx-auto max-w-[1360px] px-5 pb-[clamp(72px,12svh,140px)] sm:px-10">
      <PageHeader title="Pricing">
        Pick the closest fit. You get a clear plan and price on a free call, with no obligation.
      </PageHeader>

      <div className="grid gap-5 lg:grid-cols-3">
        {PACKAGES.map((p) => (
          <section key={p.name} className={`flex flex-col rounded-[24px] p-7 sm:p-8 ${p.featured ? "bg-fg/[0.07]" : "border border-line"}`}>
            <h2 className="text-[clamp(26px,2.2vw,34px)] font-medium leading-[1.15] tracking-[-0.03em]">{p.name}</h2>
            <p className="mt-2 text-[17px] leading-[1.45] text-muted">{p.for}</p>
            <p className="mt-7 text-[22px] font-medium">{p.price || "Get a quote"}</p>
            <p className="mt-1 text-[17px] text-muted">Ready in {p.time}</p>
            <ul className="mb-9 mt-7 flex flex-col gap-3 text-[17px] leading-[1.4]">
              {p.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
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

      <section className="mt-[clamp(64px,11svh,128px)]">
        <h2 className="text-center text-[clamp(32px,3.4vw,52px)] font-medium leading-[1.1] tracking-[-0.035em]">What happens next</h2>
        <ol className="mt-10 grid gap-9 md:grid-cols-3 md:gap-8">
          {PROCESS.map((p, i) => (
            <li key={p.step}>
              <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full bg-fg text-[17px] font-medium text-bg">{i + 1}</span>
              <h3 className="mt-4 text-[22px] font-medium tracking-[-0.02em]">{p.step}</h3>
              <p className="mt-2 max-w-[44ch] text-[17px] leading-[1.5] text-muted">{p.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
