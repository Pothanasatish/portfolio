export default function GlassCard({
  children,
  className = "",
  hoverLift = true,
}) {
  return (
    <div
      className={`group relative rounded-2xl border border-white/[0.08] bg-[#11111a]/80 backdrop-blur-xl transition-all duration-300 ${
        hoverLift
          ? "hover:-translate-y-1 hover:border-[#8b5cf6]/40 hover:shadow-[0_12px_40px_-15px_rgba(139,92,246,0.35)]"
          : ""
      } ${className}`}
    >
      {/* Soft inner top highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
      {children}
    </div>
  );
}
