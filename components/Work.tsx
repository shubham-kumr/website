"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { FEATURED, OPEN_SOURCE } from "@/lib/site";

export default function Work() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.utils
        .toArray<HTMLElement>("[data-rise]")
        .forEach((el) =>
          gsap.from(el, {
            y: 60,
            opacity: 0,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          }),
        );
      // The screenshot drifts slightly inside its frame
      gsap.fromTo(
        "[data-shot]",
        { yPercent: -4 },
        {
          yPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-frame]",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
      gsap.from("[data-phone]", {
        y: 120,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-frame]",
          start: "top bottom",
          end: "center center",
          scrub: true,
        },
      });
    },
    { scope: root },
  );

  const Wrap = FEATURED.url ? "a" : "div";

  return (
    <div ref={root}>
      <section
        id="work"
        aria-label="Recent work"
        className="flex min-h-[100svh] flex-col justify-center px-5 py-16 sm:px-10 sm:py-20 lg:py-12 2xl:py-20"
      >
        <div className="mx-auto w-full max-w-[1400px]">
          <div
            data-rise
            className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10"
          >
            <h2 className="font-display text-[clamp(44px,6vw,110px)] font-semibold leading-[0.9] tracking-[-0.04em]">
              Recent{" "}
              <span className="font-serif font-normal italic text-accent">
                work
              </span>
            </h2>
            <p className="max-w-[380px] text-[clamp(15px,0.83vw,19px)] leading-[1.6] text-muted">
              Real businesses, real customers. Every site is designed around one
              goal: getting visitors to get in touch.
            </p>
          </div>

          {/* Featured case study */}
          <article data-rise>
            <Wrap
              {...(FEATURED.url
                ? {
                    href: FEATURED.url,
                    target: "_blank",
                    rel: "noopener noreferrer",
                  }
                : {})}
              data-frame
              className="group relative block aspect-[16/10] max-h-[46svh] w-full overflow-hidden rounded-[20px] bg-bg-2 sm:rounded-[28px] lg:aspect-auto lg:h-[46svh]"
            >
              <div data-shot className="absolute inset-[-5%_0]">
                <Image
                  src={FEATURED.images.hero}
                  alt={`${FEATURED.title} website, home page`}
                  fill
                  sizes="(min-width: 1400px) 1400px, 100vw"
                  className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.03]"
                  priority
                />
              </div>
              {/* Phone view, overlapping the corner on larger screens */}
              <div
                data-phone
                className="absolute bottom-[6%] right-[4%] hidden aspect-[780/1688] h-[78%] overflow-hidden rounded-[22px] border-[5px] border-[#111] shadow-[0_30px_80px_-20px_rgba(11,13,18,.35)] md:block"
              >
                <Image
                  src={FEATURED.images.mobile}
                  alt={`${FEATURED.title} website on a phone`}
                  fill
                  sizes="20vw"
                  className="object-cover object-top"
                />
              </div>
            </Wrap>

            <div className="mt-6 grid gap-5 md:grid-cols-[1fr_1.2fr] md:gap-16 sm:mt-8">
              <div>
                <p className="font-mono text-[clamp(11px,0.573vw,15px)] uppercase tracking-[0.16em] text-muted">
                  {FEATURED.kind} · {FEATURED.year}
                </p>
                <h3 className="mt-3 font-display text-[clamp(36px,3.6vw,68px)] font-semibold leading-none tracking-[-0.03em]">
                  {FEATURED.title}
                </h3>
              </div>
              <div>
                <p className="text-[clamp(16px,0.94vw,20px)] leading-[1.6] text-fg/80">
                  {FEATURED.summary}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {FEATURED.did.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-line px-3.5 py-1.5 text-[clamp(13px,0.68vw,16px)] text-muted"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-5 font-medium">
                  {FEATURED.url && (
                    <a
                      href={FEATURED.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent underline-offset-4 hover:underline"
                    >
                      Visit the live site ↗
                    </a>
                  )}
                  {FEATURED.code && (
                    <a
                      href={FEATURED.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-fg/80 underline-offset-4 hover:text-fg hover:underline"
                    >
                      View the code ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Open-source projects, each with a live site and its code */}
      <section
        aria-label="Open source"
        className="flex min-h-[100svh] flex-col justify-center border-t border-line px-5 py-16 sm:px-10 sm:py-20 lg:py-12 2xl:py-20"
      >
        <div className="mx-auto w-full max-w-[1400px]">
          <div
            data-rise
            className="flex items-center gap-4 font-mono text-[12px] uppercase tracking-[0.16em] text-muted"
          >
            <span className="h-px w-10 bg-muted" />
            Open source · live on the web, code on GitHub
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {OPEN_SOURCE.map((p) => (
              <article key={p.title} data-rise className="group flex flex-col">
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${p.title}: open the live site`}
                  className="relative block aspect-[4/3] overflow-hidden rounded-[18px] bg-bg-2"
                >
                  <Image
                    src={p.image}
                    alt={`${p.title} live site`}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    style={{ objectPosition: p.focus }}
                    className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.04]"
                  />
                </a>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-[26px] font-semibold tracking-[-0.02em]">
                    {p.title}
                  </h3>
                  <p className="text-[14px] text-muted">{p.kind}</p>
                </div>
                <p className="mt-2 text-[15px] leading-[1.55] text-fg/75">
                  {p.summary}
                </p>
                <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.12em] text-muted">
                  {p.tags.join(" · ")}
                </p>
                <div className="mt-4 flex gap-2">
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-fg px-4 py-2 text-[14px] font-medium text-bg transition-colors hover:bg-accent"
                  >
                    Live site ↗
                  </a>
                  <a
                    href={p.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-fg/25 px-4 py-2 text-[14px] font-medium text-fg/85 transition-colors hover:border-fg hover:text-fg"
                  >
                    Code on GitHub ↗
                  </a>
                </div>
              </article>
            ))}

            <a
              data-rise
              href="#contact"
              className="group flex aspect-[4/3] flex-col justify-between self-start rounded-[18px] bg-accent p-7 text-bg"
            >
              <span className="font-mono text-[12px] uppercase tracking-[0.16em]">
                Next project
              </span>
              <span className="font-display text-[clamp(32px,2.6vw,48px)] font-semibold leading-[0.95] tracking-[-0.03em]">
                Your website{" "}
                <span className="font-serif font-normal italic">
                  could be next.
                </span>
              </span>
              <span className="flex items-center justify-between font-medium">
                Let&apos;s talk
                <span className="grid h-12 w-12 place-items-center rounded-full bg-bg text-[22px] text-accent transition-transform duration-500 group-hover:rotate-45">
                  ↗
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
