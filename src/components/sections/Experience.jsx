import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { HiOutlineBriefcase, HiOutlineAcademicCap } from "react-icons/hi2";
import portfolio from "../../data/portfolio";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import SectionHeading from "../ui/SectionHeading";
import GlassCard from "../ui/GlassCard";
import Reveal from "../ui/Reveal";

export default function Experience() {
  const prefersReduced = useReducedMotion();
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const entries = [...portfolio.experience, ...portfolio.education];

  return (
    <section id="experience" className="relative py-24 sm:py-28">
      {/* Section-specific cyan/violet glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-1/2 -z-10 h-80 w-80 -translate-y-1/2 rounded-full bg-[#22d3ee]/[0.06] blur-[130px]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="04"
          label="Experience & Education"
          title="Journey & milestones"
          subtitle="Roles, engineering teams, and academic foundations that shaped how I build software."
        />

        <div ref={timelineRef} className="relative mx-auto max-w-5xl">
          {/* Static background track */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-4 top-0 w-[2px] bg-white/[0.08] md:left-1/2 md:-translate-x-1/2"
          />

          {/* Scroll-driven animated gradient line */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReduced ? 1 : scaleY,
              transformOrigin: "top",
            }}
            className="absolute bottom-0 left-4 top-0 w-[2px] bg-gradient-to-b from-[#8b5cf6] via-[#22d3ee] to-[#f472b6] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10 md:space-y-12">
            {entries.map((entry, idx) => {
              const isLeft = idx % 2 === 0;
              const isWork = entry.type === "work";
              const Icon = isWork ? HiOutlineBriefcase : HiOutlineAcademicCap;

              return (
                <div
                  key={entry.id}
                  className={`relative flex flex-col md:flex-row ${
                    isLeft ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {/* Glowing timeline node */}
                  <div
                    aria-hidden="true"
                    className="absolute left-4 top-6 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-white/20 bg-[#0a0a0f] shadow-[0_0_20px_rgba(34,211,238,0.45)] md:left-1/2"
                  >
                    <Icon
                      className={`h-4 w-4 ${
                        isWork ? "text-[#22d3ee]" : "text-[#f472b6]"
                      }`}
                    />
                  </div>

                  {/* Card wrapper */}
                  <div
                    className={`pl-12 md:w-[calc(50%-2.25rem)] md:pl-0 ${
                      isLeft ? "md:pr-2" : "md:pl-2"
                    }`}
                  >
                    <Reveal delay={idx * 0.08}>
                      <GlassCard className="p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider ${
                              isWork
                                ? "border-[#22d3ee]/30 bg-[#22d3ee]/10 text-[#22d3ee]"
                                : "border-[#f472b6]/30 bg-[#f472b6]/10 text-[#f472b6]"
                            }`}
                          >
                            {isWork ? "Experience" : "Education"}
                          </span>
                          <span className="font-mono text-xs text-[#9ca3af]">
                            {entry.period}
                          </span>
                        </div>

                        <h3 className="mt-3 font-heading text-lg font-semibold text-white">
                          {entry.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-[#e5e7eb]/90">
                          {entry.organization}{" "}
                          <span className="text-[#9ca3af]">
                            · {entry.location}
                          </span>
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-[#9ca3af]">
                          {entry.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {entry.highlights.map((item) => (
                            <span
                              key={item}
                              className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-[#e5e7eb]/80"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </GlassCard>
                    </Reveal>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
