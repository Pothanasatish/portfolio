import { useMousePosition } from "../../hooks/useMousePosition";
import { useReducedMotion } from "../../hooks/useReducedMotion";

export default function Spotlight() {
  const prefersReduced = useReducedMotion();
  const { x, y, isTouch } = useMousePosition({ disabled: prefersReduced });

  if (prefersReduced || isTouch) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] transition-opacity duration-500"
      style={{
        background: `radial-gradient(520px circle at ${x}px ${y}px, rgba(139, 92, 246, 0.09), rgba(34, 211, 238, 0.04) 40%, transparent 72%)`,
      }}
    />
  );
}
