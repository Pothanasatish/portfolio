import { useReducedMotion } from "../../hooks/useReducedMotion";

export default function AuroraBackground() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Violet blob */}
      <div
        className={`absolute -left-[15%] -top-[15%] h-[52vw] w-[52vw] min-h-[380px] min-w-[380px] max-h-[760px] max-w-[760px] rounded-full bg-[#8b5cf6]/[0.12] blur-[130px] will-change-transform ${
          prefersReduced ? "" : "animate-aurora-1"
        }`}
      />
      {/* Cyan blob */}
      <div
        className={`absolute -right-[12%] top-[18%] h-[46vw] w-[46vw] min-h-[340px] min-w-[340px] max-h-[680px] max-w-[680px] rounded-full bg-[#22d3ee]/[0.1] blur-[130px] will-change-transform ${
          prefersReduced ? "" : "animate-aurora-2"
        }`}
      />
      {/* Pink blob */}
      <div
        className={`absolute -bottom-[18%] left-[25%] h-[48vw] w-[48vw] min-h-[360px] min-w-[360px] max-h-[700px] max-w-[700px] rounded-full bg-[#f472b6]/[0.09] blur-[140px] will-change-transform ${
          prefersReduced ? "" : "animate-aurora-3"
        }`}
      />
    </div>
  );
}
