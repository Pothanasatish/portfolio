import { useReducedMotion } from "../../hooks/useReducedMotion";

export default function Marquee({
  children,
  reverse = false,
  speed = 32,
  className = "",
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className={`group relative flex w-full overflow-hidden ${className}`}
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
      }}
    >
      <div
        className={`flex shrink-0 items-center gap-4 ${
          prefersReduced ? "flex-wrap justify-center" : "marquee-track"
        }`}
        style={
          prefersReduced
            ? undefined
            : {
                animation: `marquee-scroll ${speed}s linear infinite`,
                animationDirection: reverse ? "reverse" : "normal",
              }
        }
      >
        {children}
        {!prefersReduced && children}
      </div>
    </div>
  );
}
