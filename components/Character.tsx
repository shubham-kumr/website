"use client";

import { forwardRef, useImperativeHandle, useRef } from "react";
import { gsap, useGSAP, reduced } from "@/lib/gsap";

/*
 * An original illustrated character (me, roughly): black hoodie with green
 * drawstrings. The head and eyes follow the cursor, he blinks now and then,
 * and wave() raises his arm and waves.
 */

const INK = "#0a0a0a";
const SKIN = "#f2d3b6";

export type CharacterHandle = { wave: () => void };

const Character = forwardRef<CharacterHandle, { className?: string }>(function Character({ className }, ref) {
  const svg = useRef<SVGSVGElement>(null);
  const waving = useRef(false);

  useImperativeHandle(ref, () => ({
    wave() {
      if (waving.current || reduced()) return;
      waving.current = true;
      gsap
        .timeline({ onComplete: () => void (waving.current = false) })
        .to("[data-arm]", { rotation: -158, duration: 0.45, ease: "back.out(1.6)" })
        .to("[data-hand]", { rotation: 18, duration: 0.16, ease: "sine.inOut", yoyo: true, repeat: 5 }, ">-0.05")
        .to("[data-mouth]", { attr: { d: "M110 146 Q130 170 150 146" }, duration: 0.2 }, 0)
        .to("[data-arm]", { rotation: 0, duration: 0.6, ease: "power3.inOut" }, "+=0.15")
        .to("[data-mouth]", { attr: { d: "M112 148 Q130 162 148 148" }, duration: 0.3 }, "<");
    },
  }));

  useGSAP(
    () => {
      gsap.set("[data-arm]", { svgOrigin: "190 198" });
      gsap.set("[data-hand]", { svgOrigin: "203 332" });
      gsap.set("[data-head]", { svgOrigin: "130 178" });
      gsap.set("[data-eyes]", { svgOrigin: "130 122" });
      if (reduced()) return;

      // Blink every few seconds
      const blink = gsap.timeline({ repeat: -1, repeatDelay: 3.2 });
      blink.to("[data-eyes]", { scaleY: 0.1, duration: 0.07, yoyo: true, repeat: 1, ease: "none" });

      // Idle breathing
      gsap.to("[data-body]", { y: -2, duration: 1.8, ease: "sine.inOut", yoyo: true, repeat: -1 });

      if (!window.matchMedia("(pointer: fine)").matches) return () => blink.kill();

      // Head and eyes follow the cursor
      const ex = gsap.quickTo("[data-pupils]", "x", { duration: 0.4, ease: "power3.out" });
      const ey = gsap.quickTo("[data-pupils]", "y", { duration: 0.4, ease: "power3.out" });
      const hr = gsap.quickTo("[data-head]", "rotation", { duration: 0.8, ease: "power3.out" });
      const move = (e: PointerEvent) => {
        const r = svg.current!.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height * 0.2);
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 400);
        ex((dx / d) * 5 * k);
        ey((dy / d) * 4 * k);
        hr(gsap.utils.clamp(-7, 7, dx / 60));
      };
      window.addEventListener("pointermove", move);
      return () => {
        blink.kill();
        window.removeEventListener("pointermove", move);
      };
    },
    { scope: svg },
  );

  return (
    <svg ref={svg} viewBox="0 0 260 560" className={className} aria-hidden="true" overflow="visible">
      {/* Ground shadow */}
      <ellipse cx="130" cy="540" rx="96" ry="10" fill={INK} opacity="0.08" />

      {/* Legs and shoes */}
      <rect x="80" y="352" width="44" height="160" rx="8" fill="#2a2a2a" stroke={INK} strokeWidth="4" />
      <rect x="136" y="352" width="44" height="160" rx="8" fill="#2a2a2a" stroke={INK} strokeWidth="4" />
      <path d="M70 528c0-14 10-22 26-22h28v30H74c-2 0-4-3-4-8Z" fill="#fff" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <path d="M190 528c0-14-10-22-26-22h-28v30h50c2 0 4-3 4-8Z" fill="#fff" stroke={INK} strokeWidth="4" strokeLinejoin="round" />

      <g data-body>
        {/* Back arm (hanging) */}
        <path d="M72 200c-14 6-20 30-22 70l-4 58" stroke={INK} strokeWidth="36" strokeLinecap="round" fill="none" />
        <circle cx="46" cy="334" r="17" fill={SKIN} stroke={INK} strokeWidth="4" />

        {/* Hoodie */}
        <path d="M66 214c0-26 18-38 44-38h40c26 0 44 12 44 38l6 150H60l6-150Z" fill={INK} />
        <path d="M100 178c4 22 16 32 30 32s26-10 30-32" fill="none" stroke="#3a3a3a" strokeWidth="4" strokeLinecap="round" />
        <rect x="88" y="290" width="84" height="44" rx="12" fill="none" stroke="#3a3a3a" strokeWidth="4" />
        {/* Green drawstrings */}
        <path d="M118 196v46M142 196v46" stroke="var(--signal)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="118" cy="246" r="4.5" fill="var(--signal)" />
        <circle cx="142" cy="246" r="4.5" fill="var(--signal)" />

        {/* Waving arm */}
        <g data-arm>
          <path d="M190 200c12 8 14 36 14 76v52" stroke={INK} strokeWidth="36" strokeLinecap="round" fill="none" />
          <g data-hand>
            <circle cx="204" cy="334" r="17" fill={SKIN} stroke={INK} strokeWidth="4" />
          </g>
        </g>

        {/* Head */}
        <g data-head>
          <rect x="116" y="160" width="28" height="24" fill={SKIN} stroke={INK} strokeWidth="4" />
          <circle cx="68" cy="124" r="11" fill={SKIN} stroke={INK} strokeWidth="4" />
          <circle cx="192" cy="124" r="11" fill={SKIN} stroke={INK} strokeWidth="4" />
          <ellipse cx="130" cy="114" rx="62" ry="64" fill={SKIN} stroke={INK} strokeWidth="4" />
          {/* Hair */}
          <path d="M66 112c-6-56 30-80 70-78 40 2 64 30 58 78-8-18-24-30-46-32 6 8 6 14 4 18-16-14-40-20-62-14 4 4 4 8 2 12-12 2-20 8-26 16Z" fill={INK} />
          {/* Eyebrows */}
          <path d="M98 104l18-3M144 101l18 3" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
          {/* Eyes */}
          <g data-eyes>
            <g data-pupils>
              <circle cx="108" cy="124" r="6.5" fill={INK} />
              <circle cx="152" cy="124" r="6.5" fill={INK} />
            </g>
          </g>
          {/* Cheeks */}
          <circle cx="94" cy="142" r="7" fill="#f0a98f" opacity="0.6" />
          <circle cx="166" cy="142" r="7" fill="#f0a98f" opacity="0.6" />
          {/* Mouth */}
          <path data-mouth d="M112 148 Q130 162 148 148" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
});

export default Character;
