import { useRef, useState } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

export default function MagneticButton({
  children,
  strength = 0.28,
  className = "",
  ...props
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    setOffset({
      x: (event.clientX - centerX) * strength,
      y: (event.clientY - centerY) * strength,
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: prefersReduced
          ? undefined
          : `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 0.12s ease-out",
      }}
      className={`inline-block ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
