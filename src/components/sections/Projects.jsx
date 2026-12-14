import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaGithub } from "react-icons/fa6";
import { HiOutlineArrowTopRightOnSquare } from "react-icons/hi2";
import portfolio from "../../data/portfolio";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import SectionHeading from "../ui/SectionHeading";
import GlassCard from "../ui/GlassCard";
import TiltCard from "../ui/TiltCard";
import Reveal from "../ui/Reveal";

export default function Projects() {
  const prefersReduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(portfolio.projects.map((p) => p.category)));
    return ["All", ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return portfolio.projects;
    return portfolio.projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      {/* Section-specific pink glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-1/3 -z-10 h-80 w-80 rounded-full bg-[#f472b6]/[0.07] blur-[130px]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="03"
          label="Projects"
          title="Selected work & experiments"
          subtitle="A curated set of production apps, developer tools, and interactive UI systems."
        />

        {/* Category Filter Pills */}
        <Reveal className="mb-10">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#11111a]/80 p-1.5 backdrop-blur-md"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                    isActive ? "text-white" : "text-[#9ca3af] hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={prefersReduced ? undefined : "project-filter-pill"}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#8b5cf6] via-[#22d3ee] to-[#f472b6] opacity-90"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Projects Grid */}
        <motion.div
          layout={!prefersReduced}
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout={!prefersReduced}
                initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard className="h-full">
                  <GlassCard className="flex h-full flex-col overflow-hidden p-5">
                    {/* Gradient Thumbnail */}
                    <div
                      className="relative mb-5 flex h-40 w-full items-end overflow-hidden rounded-xl border border-white/10 p-4"
                      style={{
                        background: `linear-gradient(135deg, ${project.gradient[0]}33 0%, ${project.gradient[1]}22 100%)`,
                      }}
                    >
                      <div
                        aria-hidden="true"
                        className="absolute -right-8 -top-8 h-28 w-28 rounded-full blur-2xl"
                        style={{ backgroundColor: `${project.gradient[0]}55` }}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute -bottom-8 left-6 h-24 w-24 rounded-full blur-2xl"
                        style={{ backgroundColor: `${project.gradient[1]}44` }}
                      />
                      <span className="relative z-10 rounded-full border border-white/15 bg-[#0a0a0f]/75 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#e5e7eb] backdrop-blur-md">
                        {project.category}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="font-heading text-lg font-semibold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#9ca3af]">
                      {project.description}
                    </p>

                    {/* Tech Tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-[#e5e7eb]/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="mt-5 flex items-center gap-3 border-t border-white/[0.06] pt-4">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9ca3af] transition-colors hover:text-white"
                      >
                        <FaGithub className="h-4 w-4" />
                        <span>View on GitHub</span>
                      </a>
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} live demo`}
                          className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-[#22d3ee] transition-colors hover:text-white"
                        >
                          <span>Live Demo</span>
                          <HiOutlineArrowTopRightOnSquare className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </GlassCard>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
