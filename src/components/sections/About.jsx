import {
  HiOutlineMapPin,
  HiOutlineAcademicCap,
  HiOutlineSparkles,
} from "react-icons/hi2";
import portfolio from "../../data/portfolio";
import SectionHeading from "../ui/SectionHeading";
import GlassCard from "../ui/GlassCard";
import Reveal from "../ui/Reveal";

function StatItem({ label, value }) {
  return (
    <div className="flex flex-col rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
      <span className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
        <span className="gradient-text">{value}</span>
      </span>
      <span className="mt-1 text-xs font-medium text-[#9ca3af]">{label}</span>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      {/* Section-specific cyan ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 -z-10 h-80 w-80 rounded-full bg-[#22d3ee]/[0.07] blur-[120px]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="01"
          label="About"
          title="Crafting practical software with engineering discipline"
          subtitle="A closer look at my academic background, current focus areas, and core stack."
        />

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Bio Card */}
          <Reveal className="md:col-span-7">
            <GlassCard className="flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#8b5cf6]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#8b5cf6]" />
                  Background
                </div>
                <div className="space-y-4 text-sm leading-relaxed text-[#e5e7eb]/90 sm:text-base">
                  {portfolio.bio.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4">
                {["Java", "Python", "MERN Stack", "DSA", "AI / ML"].map(
                  (pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#9ca3af]"
                    >
                      {pill}
                    </span>
                  )
                )}
              </div>
            </GlassCard>
          </Reveal>

          {/* Photo Card */}
          <Reveal delay={0.1} className="md:col-span-5">
            <GlassCard className="flex h-full flex-col items-center justify-center overflow-hidden p-6 sm:p-8">
              <div className="relative h-48 w-48 overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0f] sm:h-56 sm:w-56">
                <img
                  src={portfolio.photo}
                  alt={`${portfolio.name} avatar`}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/70 via-transparent to-transparent"
                />
              </div>
              <div className="mt-4 text-center">
                <p className="font-heading text-base font-semibold text-white">
                  {portfolio.name}
                </p>
                <p className="font-mono text-xs text-[#22d3ee]">
                  {portfolio.roles[0]}
                </p>
              </div>
            </GlassCard>
          </Reveal>

          {/* Academic Stats Card */}
          <Reveal delay={0.15} className="md:col-span-6">
            <GlassCard className="h-full p-6 sm:p-7">
              <div className="mb-4 font-mono text-xs uppercase tracking-widest text-[#22d3ee]">
                Academic Highlights
              </div>
              <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
                {portfolio.stats.map((stat) => (
                  <StatItem
                    key={stat.label}
                    label={stat.label}
                    value={stat.value}
                  />
                ))}
              </div>
            </GlassCard>
          </Reveal>

          {/* Currently Learning + Location & Availability */}
          <div className="flex flex-col gap-5 md:col-span-6">
            <Reveal delay={0.2}>
              <GlassCard className="p-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8b5cf6]/30 bg-[#8b5cf6]/10 text-[#8b5cf6]">
                    <HiOutlineAcademicCap className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-heading text-sm font-semibold text-white">
                      Currently Learning
                    </h3>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {portfolio.currentlyLearning.map((topic) => (
                        <li
                          key={topic}
                          className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-xs text-[#9ca3af]"
                        >
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </GlassCard>
            </Reveal>

            <Reveal delay={0.25}>
              <GlassCard className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#22d3ee]/30 bg-[#22d3ee]/10 text-[#22d3ee]">
                      <HiOutlineMapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-heading text-sm font-semibold text-white">
                        {portfolio.location}
                      </h3>
                      <p className="mt-1 text-sm text-[#9ca3af]">
                        {portfolio.availability}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-400">
                    <HiOutlineSparkles className="h-3 w-3" />
                    Available
                  </span>
                </div>
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
