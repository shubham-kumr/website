"use client";

import { useEffect, useRef, useState } from "react";
import { reduced } from "@/lib/gsap";

const CHARS = "/!<>-_\\[]{}=+*^?#";

/**
 * Animates from one string to another: random characters sweep across and
 * each letter settles left to right. Returns a function that cancels it.
 */
function scramble(from: string, to: string, ms: number, update: (s: string) => void, done?: () => void) {
  const len = Math.max(from.length, to.length);
  const start = performance.now();
  let raf = 0;
  const frame = (now: number) => {
    const t = Math.min(1, (now - start) / ms);
    let out = "";
    for (let c = 0; c < len; c++) {
      if (to[c] === " " && t * len > c - 2) out += " "; // keep word gaps steady
      else if (t >= (c + 1) / len) out += to[c] ?? "";
      else if (t * len > c - 2) out += CHARS[Math.floor(Math.random() * CHARS.length)];
      else out += from[c] ?? "";
    }
    update(out);
    if (t < 1) raf = requestAnimationFrame(frame);
    else done?.();
  };
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}

/** Cycles through `words`, scrambling from one to the next and pausing `hold` seconds on each. */
export default function Scramble({ words, hold = 1.6, speed = 0.8, className = "" }: { words: string[]; hold?: number; speed?: number; className?: string }) {
  const [text, setText] = useState(words[0]);
  const el = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reduced() || words.length < 2) return;
    let i = 0;
    let cancel = () => {};
    let timer: ReturnType<typeof setTimeout>;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el.current!);

    const next = () => {
      if (!visible) {
        timer = setTimeout(next, 500);
        return;
      }
      const from = words[i];
      i = (i + 1) % words.length;
      cancel = scramble(from, words[i], speed * 1000, setText, () => (timer = setTimeout(next, hold * 1000)));
    };
    timer = setTimeout(next, hold * 1000);
    return () => {
      cancel();
      clearTimeout(timer);
      io.disconnect();
    };
  }, [words, hold, speed]);

  return (
    <span ref={el} className={`relative inline-grid whitespace-nowrap ${className}`} aria-label={words.join(", ")} role="text">
      {/* Every word stacked invisibly in one cell: the box takes the widest, so the line never jumps */}
      {words.map((w) => (
        <span key={w} aria-hidden="true" className="invisible col-start-1 row-start-1">
          {w}
        </span>
      ))}
      <span aria-hidden="true" className="absolute inset-0">
        {text}
      </span>
    </span>
  );
}

/**
 * A button label that scrambles and settles back into itself only when the
 * pointer enters (or keyboard focus reaches) its parent. The box is sized by
 * the real text, so the button never changes width.
 */
export function ScrambleLabel({ text, speed = 0.5 }: { text: string; speed?: number }) {
  const [shown, setShown] = useState(text);
  const el = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = el.current?.parentElement;
    if (!host || reduced()) return;
    let cancel = () => {};
    const run = () => {
      cancel();
      cancel = scramble(text, text, speed * 1000, setShown);
    };
    host.addEventListener("pointerenter", run);
    host.addEventListener("focus", run);
    return () => {
      cancel();
      host.removeEventListener("pointerenter", run);
      host.removeEventListener("focus", run);
    };
  }, [text, speed]);

  return (
    <span ref={el} className="relative inline-block whitespace-nowrap">
      {/* The real text sizes the box and is what screen readers read */}
      <span className="opacity-0">{text}</span>
      {/* Out of the layout, so scrambled symbols (which can be wider) never resize the button */}
      <span aria-hidden="true" className="absolute inset-0 flex justify-center">
        {shown}
      </span>
    </span>
  );
}
