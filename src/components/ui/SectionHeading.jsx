import { useRef, useState } from "react";
import { motion } from "framer-motion";
import SplitText from "./SplitText";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_";

export default function SectionHeading({
  number,
  label,
  title,
  subtitle,
  align = "left",
}) {
  const prefersReduced = useReducedMotion();
  const baseLabel = `${number} / ${label}`;
  const [displayLabel, setDisplayLabel] = useState(baseLabel);
  const timerRef = useRef(null);

  const handleScramble = () => {
    if (prefersReduced) return;
    let iteration = 0;
    window.clearInterval(timerRef.current);

    timerRef.current = window.setInterval(() => {
      setDisplayLabel(
        baseLabel
          .split("")
          .map((char, index) => {
            if (char === " " || char === "/") return char;
            if (index < iteration) return baseLabel[index];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );
      iteration += 0.6;
      if (iteration >= baseLabel.length) {
        window.clearInterval(timerRef.current);
        setDisplayLabel(baseLabel);
      }
    }, 28);
  };

  const isCentered = align === "center";

  return (
    <div
      className={`mb-14 ${isCentered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}
    >
      <span
        onMouseEnter={handleScramble}
        className="inline-block cursor-default font-mono text-xs uppercase tracking-[0.22em] text-[#22d3ee]"
      >
        {displayLabel}
      </span>

      <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#e5e7eb] sm:text-4xl lg:text-[2.65rem]">
        <SplitText text={title} mode="words" stagger={0.06} />
      </h2>

      <div
        className={`mt-4 h-[2px] w-24 overflow-hidden rounded-full bg-white/10 ${
          isCentered ? "mx-auto" : ""
        }`}
      >
        {prefersReduced ? (
          <div className="h-full w-full bg-gradient-to-r from-[#8b5cf6] via-[#22d3ee] to-[#f472b6]" />
        ) : (
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: isCentered ? "center" : "left" }}
            className="h-full w-full bg-gradient-to-r from-[#8b5cf6] via-[#22d3ee] to-[#f472b6]"
          />
        )}
      </div>

      {subtitle && (
        <p className="mt-4 text-sm leading-relaxed text-[#9ca3af] sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
