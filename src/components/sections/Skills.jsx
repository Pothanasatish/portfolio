import {
  FaJava,
  FaPython,
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa6";
import {
  SiJavascript,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiSqlite,
  SiNumpy,
  SiPandas,
  SiTensorflow,
  SiPostman,
  SiJupyter,
} from "react-icons/si";
import portfolio from "../../data/portfolio";
import SectionHeading from "../ui/SectionHeading";
import GlassCard from "../ui/GlassCard";
import Marquee from "../ui/Marquee";
import Reveal from "../ui/Reveal";

const TECH_ROW_1 = [
  { name: "Java", icon: FaJava, color: "#fb923c" },
  { name: "Python", icon: FaPython, color: "#60a5fa" },
  { name: "JavaScript", icon: SiJavascript, color: "#facc15" },
  { name: "React.js", icon: FaReact, color: "#22d3ee" },
  { name: "HTML5", icon: FaHtml5, color: "#f97316" },
  { name: "CSS3", icon: FaCss3Alt, color: "#38bdf8" },
  { name: "Node.js", icon: FaNodeJs, color: "#4ade80" },
  { name: "Express.js", icon: SiExpress, color: "#e5e7eb" },
];

const TECH_ROW_2 = [
  { name: "MongoDB", icon: SiMongodb, color: "#4ade80" },
  { name: "Firebase", icon: SiFirebase, color: "#fbbf24" },
  { name: "SQLite", icon: SiSqlite, color: "#38bdf8" },
  { name: "TensorFlow", icon: SiTensorflow, color: "#fb923c" },
  { name: "NumPy", icon: SiNumpy, color: "#60a5fa" },
  { name: "Pandas", icon: SiPandas, color: "#a78bfa" },
  { name: "Git", icon: FaGitAlt, color: "#f87171" },
  { name: "GitHub", icon: FaGithub, color: "#e5e7eb" },
  { name: "Jupyter", icon: SiJupyter, color: "#fb923c" },
  { name: "Postman", icon: SiPostman, color: "#f97316" },
];

function TechPill({ name, icon: Icon, color }) {
  return (
    <div className="flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-[#11111a]/80 px-4 py-2 backdrop-blur-md transition-colors hover:border-white/20">
      <Icon className="h-4 w-4 shrink-0" style={{ color }} />
      <span className="whitespace-nowrap font-mono text-xs text-[#e5e7eb]">
        {name}
      </span>
    </div>
  );
}

function SkillCategoryCard({ group, index }) {
  return (
    <Reveal delay={index * 0.06}>
      <GlassCard className="h-full p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-heading text-base font-semibold text-white">
            {group.category}
          </h3>
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{
              backgroundColor: group.accent,
              boxShadow: `0 0 12px ${group.accent}`,
            }}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {group.items.map((item) => (
            <span
              key={item}
              className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-[#e5e7eb] transition-colors hover:border-white/20 hover:bg-white/[0.06]"
            >
              {item}
            </span>
          ))}
        </div>
      </GlassCard>
    </Reveal>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-28">
      {/* Section-specific violet glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 -z-10 h-80 w-80 -translate-y-1/2 rounded-full bg-[#8b5cf6]/[0.08] blur-[130px]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="02"
          label="Skills"
          title="Tools & technologies I build with"
          subtitle="A well-rounded toolkit spanning languages, full-stack web frameworks, databases, and AI/ML libraries."
        />

        {/* Dual opposite-direction marquees */}
        <div className="mb-14 space-y-4">
          <Marquee speed={30}>
            {TECH_ROW_1.map((tech) => (
              <TechPill key={tech.name} {...tech} />
            ))}
          </Marquee>
          <Marquee speed={34} reverse>
            {TECH_ROW_2.map((tech) => (
              <TechPill key={tech.name} {...tech} />
            ))}
          </Marquee>
        </div>

        {/* Six Skill Category Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolio.skills.map((group, idx) => (
            <SkillCategoryCard
              key={group.category}
              group={group}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
