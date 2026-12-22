import type { ReactNode } from "react";

/** Top of every inner page: its name in the hero's type and one line about it. `alone` centres it on the screen. */
export default function PageHeader({ title, alone, children }: { title: string; alone?: boolean; children: ReactNode }) {
  return (
    <header className={`flex flex-col items-center text-center ${alone ? "min-h-[100svh] justify-center py-24" : "pb-[clamp(40px,7svh,80px)] pt-[clamp(120px,19svh,190px)]"}`}>
      <h1 className="rise text-[clamp(48px,7vw,104px)] font-medium leading-[1.1] tracking-[-0.035em]">{title}</h1>
      <p className="rise mt-4 max-w-[40ch] text-balance text-[clamp(18px,1.55vw,27px)] leading-[1.45] text-muted" style={{ animationDelay: "90ms" }}>
        {children}
      </p>
    </header>
  );
}
