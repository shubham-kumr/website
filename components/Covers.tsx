import React from "react";
import type { Cover } from "@/lib/site";

/*
 * Generated cover art for the concept projects: pure SVG with CSS loops, no
 * image files. Replace a cover with a real screenshot or video when ready.
 */

const full = "absolute inset-0 h-full w-full";

function Pulse() {
  return (
    <div className={`${full} bg-[radial-gradient(circle_at_50%_60%,#ff6a3d_0%,#c2300f_45%,#2a0a05_100%)]`}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={full}>
        {[40, 75, 110, 145, 180].map((r, i) => (
          <circle key={r} cx="200" cy="170" r={r} fill="none" stroke="#ffd9c9" strokeOpacity={0.35 - i * 0.05} strokeWidth="1" style={{ transformOrigin: "200px 170px", animation: `breathe ${3 + i * 0.4}s ease-in-out ${i * 0.2}s infinite` }} />
        ))}
        <path
          d="M0 170h120l14-30 18 70 22-120 20 110 14-30h192"
          fill="none"
          stroke="#fff4ee"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="700"
          strokeDashoffset="700"
          style={{ animation: "dash 2.6s cubic-bezier(.6,0,.2,1) infinite" }}
        />
      </svg>
      {/* phone silhouette */}
      <div className="absolute left-1/2 top-1/2 h-[64%] w-[22%] -translate-x-1/2 -translate-y-1/2 rounded-[22px] border border-white/40 bg-white/10 backdrop-blur-md">
        <div className="mx-auto mt-[12%] grid h-[38%] w-[70%] place-items-center rounded-full border-[5px] border-white/80 border-r-white/20 font-display text-[clamp(14px,2vw,26px)] font-semibold text-white">72</div>
        <div className="mx-auto mt-[14%] space-y-2 w-[70%]">
          <div className="h-1.5 rounded-full bg-white/60" />
          <div className="h-1.5 w-2/3 rounded-full bg-white/40" />
        </div>
      </div>
    </div>
  );
}

function Ledger() {
  const bars = [30, 52, 41, 66, 48, 78, 60, 90, 72, 84, 64, 96];
  return (
    <div className={`${full} bg-[#16121f]`}>
      <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(#2c2640 1px,transparent 1px),linear-gradient(90deg,#2c2640 1px,transparent 1px)", backgroundSize: "36px 36px" }} />
      <div className="absolute left-[14%] top-[10%] font-display text-[clamp(28px,5vw,64px)] font-semibold tracking-[-0.03em] text-[#b9a6ff]">
        $48,210<span className="text-white/40">.32</span>
      </div>
      <div className="absolute left-[14%] top-[28%] rounded-full bg-[#3ee0c5]/15 px-3 py-1 font-mono text-[clamp(11px,0.573vw,16px)] text-[#3ee0c5]">▲ 12.4% this month</div>
      <div className="absolute inset-x-[14%] bottom-[10%] flex h-[45%] items-end gap-[1.5%]">
        {bars.map((h, i) => (
          <span
            key={i}
            className="flex-1 origin-bottom rounded-t-[4px]"
            style={{ height: `${h}%`, background: i === bars.length - 1 ? "#b9a6ff" : "#b9a6ff33", animation: `eq ${2 + (i % 4) * 0.5}s ease-in-out ${i * 0.12}s infinite` }}
          />
        ))}
      </div>
    </div>
  );
}

function Atlas() {
  const shapes = ["rounded-full", "rounded-none", "rounded-[30%]", "rounded-t-full", "rounded-full", "rounded-bl-full", "rounded-none", "rounded-tr-full", "rounded-[30%]"];
  const colors = ["#0b0b0c", "#ff4d1f", "#b9a6ff", "#3ee0c5", "#0b0b0c", "#ff4d1f", "#b9a6ff", "#0b0b0c", "#3ee0c5"];
  return (
    <div className={`${full} grid place-items-center bg-[#e9e3d6]`}>
      <div className="grid w-[62%] grid-cols-3 gap-[4%]">
        {shapes.map((s, i) => (
          <span key={i} className={`aspect-square ${s}`} style={{ background: colors[i], animation: `spin ${10 + i * 2}s linear infinite ${i % 2 ? "reverse" : ""}` }} />
        ))}
      </div>
      <span className="absolute bottom-[6%] left-[12%] font-mono text-[clamp(11px,0.573vw,16px)] uppercase tracking-[0.16em] text-[#0b0b0c]/60">tokens / components / docs</span>
      <span className="absolute right-[12%] top-[6%] font-serif text-[clamp(28px,4vw,56px)] italic text-[#0b0b0c]">Aa</span>
    </div>
  );
}

function Echo() {
  return (
    <div className={`${full} bg-[radial-gradient(circle_at_50%_50%,#0f3b36_0%,#07110f_70%)]`}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={full}>
        {Array.from({ length: 64 }, (_, i) => {
          const a = (i / 64) * Math.PI * 2;
          const len = 30 + ((i * 37) % 50);
          const x1 = 200 + Math.cos(a) * 60;
          const y1 = 150 + Math.sin(a) * 60;
          return (
            <line
              key={i}
              x1={x1.toFixed(2)}
              y1={y1.toFixed(2)}
              x2={(200 + Math.cos(a) * (60 + len)).toFixed(2)}
              y2={(150 + Math.sin(a) * (60 + len)).toFixed(2)}
              stroke="#3ee0c5"
              strokeWidth="2.4"
              strokeLinecap="round"
              style={{ transformOrigin: `${x1.toFixed(2)}px ${y1.toFixed(2)}px`, animation: `breathe ${1 + (i % 5) * 0.3}s ease-in-out ${(i % 7) * 0.1}s infinite` }}
            />
          );
        })}
        <circle cx="200" cy="150" r="46" fill="#3ee0c5" />
        <circle cx="200" cy="150" r="10" fill="#07110f" />
      </svg>
    </div>
  );
}

export default function CoverArt({ cover }: { cover: Cover }) {
  if (cover === "pulse") return <Pulse />;
  if (cover === "ledger") return <Ledger />;
  if (cover === "atlas") return <Atlas />;
  return <Echo />;
}
