"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

const fmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

/** Location plus a live clock in India Standard Time. Renders after mount to avoid a server/client mismatch. */
export default function Clock({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const [h, m, s] = (now ?? "--:--:--").split(":");
  return (
    <p className={`font-mono text-[clamp(11px,0.573vw,16px)] uppercase leading-[1.8] tracking-[0.14em] text-fg/60 ${className}`}>
      <span className="text-fg/85">{SITE.location}</span>
      <br />
      <span className="text-[clamp(20px,1.042vw,29px)] tracking-[0.04em] text-fg tabular-nums sm:text-[24px]" aria-live="off">
        {h}
        <span className="animate-pulse">:</span>
        {m}
        <span className="text-fg/50">:{s}</span>
      </span>
      <br />
      <span className="whitespace-nowrap">
        IST<span className="hidden sm:inline"> · GMT+5:30</span>
      </span>
    </p>
  );
}
