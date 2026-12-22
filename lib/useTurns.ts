"use client";

import { useEffect, useState } from "react";
import { reduced } from "@/lib/gsap";

/**
 * Takes turns through `count` items for a changing sentence. Spread `point(i)`
 * on an item's element: while it is pointed at or focused, its turn holds.
 */
export function useTurns(count: number) {
  const [now, setNow] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || reduced()) return;
    const id = setInterval(() => {
      if (!document.hidden) setNow((t) => (t + 1) % count);
    }, 4200);
    return () => clearInterval(id);
  }, [count, held]);

  const hold = (i: number) => {
    setHeld(true);
    setNow(i);
  };
  const release = () => setHeld(false);
  const point = (i: number) => ({
    onPointerEnter: (e: { pointerType: string }) => e.pointerType === "mouse" && hold(i),
    onPointerLeave: release,
    onFocus: () => hold(i),
    onBlur: release,
  });
  return { now, point };
}
