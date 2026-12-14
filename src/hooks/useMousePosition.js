import { useEffect, useRef, useState } from "react";

/**
 * Tracks pointer coordinates with requestAnimationFrame throttling
 * and automatically disables tracking on coarse-pointer (touch) devices.
 */
export function useMousePosition({ disabled = false } = {}) {
  const [position, setPosition] = useState({ x: -9999, y: -9999 });
  const [isTouch, setIsTouch] = useState(false);
  const frameRef = useRef(null);
  const latestRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const coarseQuery = window.matchMedia("(pointer: coarse)");
    const checkTouch = () => {
      const touchCapable = coarseQuery.matches || navigator.maxTouchPoints > 0;
      setIsTouch(touchCapable);
    };

    checkTouch();
    coarseQuery.addEventListener("change", checkTouch);
    return () => coarseQuery.removeEventListener("change", checkTouch);
  }, []);

  useEffect(() => {
    if (disabled || isTouch || typeof window === "undefined") return;

    const handleMouseMove = (event) => {
      latestRef.current = { x: event.clientX, y: event.clientY };

      if (frameRef.current === null) {
        frameRef.current = window.requestAnimationFrame(() => {
          setPosition(latestRef.current);
          frameRef.current = null;
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, [disabled, isTouch]);

  return { ...position, isTouch };
}
