import { HiOutlineCheckBadge } from "react-icons/hi2";
import portfolio from "../../data/portfolio";
import SectionHeading from "../ui/SectionHeading";
import GlassCard from "../ui/GlassCard";
import Reveal from "../ui/Reveal";

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-20 sm:py-24">
      {/* Subtle violet/pink ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-1/2 -z-10 h-64 w-64 -translate-y-1/2 rounded-full bg-[#8b5cf6]/[0.07] blur-[120px]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="05"
          label="Certifications"
          title="Verified credentials"
          subtitle="Verified credentials across Python programming and AI/ML virtual internships."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {portfolio.certifications.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.08}>
              <GlassCard className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#22d3ee]/30 bg-[#22d3ee]/10 text-[#22d3ee] transition-transform duration-300 group-hover:scale-105">
                      <HiOutlineCheckBadge className="h-6 w-6" />
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-[#9ca3af]">
                      {cert.year}
                    </span>
                  </div>

                  <h3 className="font-heading text-base font-semibold leading-snug text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#9ca3af]">{cert.issuer}</p>
                </div>

                <div className="mt-5 border-t border-white/[0.06] pt-3">
                  <span className="font-mono text-[11px] tracking-wider text-[#9ca3af]/80">
                    ID: {cert.credentialId}
                  </span>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
