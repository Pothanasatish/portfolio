import { useEffect, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

/**
 * Animates a number from 0 to `target` when `start` becomes true.
 */
export function useCountUp(target, { start = false, duration = 1400 } = {}) {
  const prefersReduced = useReducedMotion();
  const [count, setCount] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (prefersReduced || !start) return;

    let rafId = 0;
    let startTime = null;

    const tick = (timestamp) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [target, start, duration, prefersReduced]);

  return prefersReduced ? target : count;
}
