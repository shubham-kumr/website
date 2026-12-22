import Packages from "@/components/Packages";
import Pill, { type Look } from "@/components/Pill";
import { PROCESS } from "@/lib/site";

// From idea to finished, like the three pills in the hero
const STEPS: { sticker: string; look: Look }[] = [
  { sticker: "chat", look: "dashed" },
  { sticker: "palette", look: "soft" },
  { sticker: "rocket", look: "solid" },
];

/** The home page's pricing section: the packages, then the three steps after someone gets in touch. */
export default function Pricing() {
  return (
    <section id="pricing" className="font-footer mx-auto max-w-[1360px] px-5 pb-[clamp(80px,14svh,160px)] sm:px-10">
      <Packages />

      <div className="mt-[clamp(80px,14svh,160px)]">
        <h3 className="text-center text-[clamp(34px,4vw,60px)] font-medium leading-[1.1] tracking-[-0.035em]">What happens next</h3>
        <ol className="mt-[clamp(36px,6svh,64px)] grid gap-10 lg:grid-cols-3 lg:gap-5">
          {PROCESS.map((p, i) => (
            <li key={p.step} className="lg:px-9">
              <h4 className="text-[30px] font-medium tracking-[-0.035em]">
                <Pill {...STEPS[i]} text={p.step} className="" />
              </h4>
              <p className="mt-4 max-w-[46ch] text-[18px] leading-[1.5] text-muted">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
