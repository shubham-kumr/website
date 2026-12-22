import type { STICKERS } from "@/lib/stickers";

/* The drawn stickers and faces, shared by the landing section and the footer pile. */

const TAU = Math.PI * 2;

/** A closed outline in a 100×100 box from a radius function. */
function outline(radius: (a: number) => number) {
  const points = Array.from({ length: 96 }, (_, i) => {
    const a = (i / 96) * TAU;
    const r = radius(a);
    return `${(50 + r * Math.cos(a)).toFixed(1)} ${(50 + r * Math.sin(a)).toFixed(1)}`;
  });
  return `M${points.join("L")}Z`;
}
const superellipse = (n: number, r: number) => (a: number) => r / (Math.abs(Math.cos(a)) ** n + Math.abs(Math.sin(a)) ** n) ** (1 / n);

export const FACES = [
  outline(() => 40), // circle
  outline(superellipse(5, 37)), // soft square
  outline((a) => 38 * (1 + 0.13 * Math.cos(4 * a + Math.PI))), // clover
  outline((a) => 38 * (1 + 0.1 * Math.cos(3 * a - Math.PI / 2))), // soft triangle
  outline((a) => 39 * (1 + 0.055 * Math.cos(9 * a))), // cookie
  outline(superellipse(1.35, 43)), // diamond
];

/** Icon with a white die-cut edge and a hairline around it. */
export function Sticker({ color, ink, back, line }: (typeof STICKERS)[number]) {
  return (
    <svg viewBox="-90 -1050 1140 1140" className="h-full w-full overflow-visible" strokeLinejoin="round">
      <path d={back} fill="none" stroke="#d4d4d4" strokeWidth="170" />
      <path d={back} fill="none" stroke="#fff" strokeWidth="130" />
      {/* One path per shape: as a single path, overlapping shapes would cut holes in each other */}
      {back.split(/(?=M)/).map((d, i) => (
        <path key={i} d={d} fill={color} />
      ))}
      <path d={line} fill={ink} />
    </svg>
  );
}

/** A blinking face; move its [data-eyes] group to make it look around. */
export function Face({ path, color, delay }: { path: string; color: string; delay: number }) {
  const blink = { animationDelay: `${delay}s` };
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible" strokeLinejoin="round">
      <path d={path} fill="none" stroke="#d4d4d4" strokeWidth="15" />
      <path d={path} fill={color} stroke="#fff" strokeWidth="11.5" style={{ paintOrder: "stroke" }} />
      <g data-eyes fill="#111">
        <rect className="sticker-eye" style={blink} x="33.6" y="39" width="10.8" height="17" rx="5.4" />
        <rect className="sticker-eye" style={blink} x="55.6" y="39" width="10.8" height="17" rx="5.4" />
      </g>
    </svg>
  );
}
