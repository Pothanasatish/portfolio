import { useEffect, useState } from "react";
import { useMousePosition } from "../../hooks/useMousePosition";
import { useReducedMotion } from "../../hooks/useReducedMotion";

export default function Cursor() {
  const prefersReduced = useReducedMotion();
  const { x, y, isTouch } = useMousePosition({ disabled: prefersReduced });
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReduced || isTouch || typeof window === "undefined") return;

    const handleMouseOver = (event) => {
      const target = event.target?.closest?.("a, button, input, textarea, [role='button']");
      setHoveringInteractive(Boolean(target));
    };

    const handleMouseEnter = () => setVisible(true);
    const handleMouseLeave = () => setVisible(false);

    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [prefersReduced, isTouch]);

  const isVisible = visible || (x > 0 && y > 0);
  if (prefersReduced || isTouch || !isVisible || x < 0) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Center dot */}
      <div
        className="fixed left-0 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#22d3ee]"
        style={{
          transform: `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`,
        }}
      />
      {/* Trailing ring */}
      <div
        className={`fixed left-0 top-0 rounded-full border transition-all duration-200 ease-out ${
          hoveringInteractive
            ? "h-11 w-11 border-[#f472b6]/70 bg-[#8b5cf6]/10"
            : "h-7 w-7 border-[#8b5cf6]/60"
        }`}
        style={{
          transform: `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`,
          transitionProperty: "width, height, border-color, background-color, transform",
          transitionDuration: "160ms",
        }}
      />
    </div>
  );
}
