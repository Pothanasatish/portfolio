import MagneticButton from "./MagneticButton";

export default function GradientButton({
  children,
  href,
  variant = "primary",
  className = "",
  onClick,
  type = "button",
  disabled = false,
  ...rest
}) {
  const baseClasses =
    "relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee]";

  const variantClasses =
    variant === "primary"
      ? "bg-gradient-to-r from-[#8b5cf6] via-[#22d3ee] to-[#f472b6] bg-[length:200%_auto] text-white shadow-[0_0_24px_-6px_rgba(139,92,246,0.55)] hover:bg-right hover:shadow-[0_0_32px_-4px_rgba(34,211,238,0.65)]"
      : "border border-white/15 bg-white/[0.04] text-[#e5e7eb] backdrop-blur-md hover:border-[#22d3ee]/50 hover:bg-white/[0.08]";

  const content = href ? (
    <a
      href={href}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${className}`}
      {...rest}
    >
      {children}
    </a>
  ) : (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses} ${
        disabled ? "cursor-not-allowed opacity-60" : ""
      } ${className}`}
      {...rest}
    >
      {children}
    </button>
  );

  return <MagneticButton>{content}</MagneticButton>;
}
