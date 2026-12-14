import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import {
  HiOutlineArrowDown,
  HiOutlineArrowDownTray,
  HiOutlineEnvelope,
  HiOutlineSparkles,
} from "react-icons/hi2";
import portfolio from "../../data/portfolio";
import { useMousePosition } from "../../hooks/useMousePosition";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import SplitText from "../ui/SplitText";
import GradientButton from "../ui/GradientButton";

const SOCIAL_ICON_MAP = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  email: HiOutlineEnvelope,
};

export default function Hero({ onNavigate }) {
  const prefersReduced = useReducedMotion();
  const { x, y, isTouch } = useMousePosition({ disabled: prefersReduced });

  // Subtle parallax offset based on pointer position relative to viewport center
  const parallaxX =
    prefersReduced || isTouch || x < 0 || typeof window === "undefined"
      ? 0
      : ((x / window.innerWidth) - 0.5) * 18;
  const parallaxY =
    prefersReduced || isTouch || y < 0 || typeof window === "undefined"
      ? 0
      : ((y / window.innerHeight) - 0.5) * 18;

  const typeSequence = portfolio.roles.flatMap((role) => [role, 2200]);

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden py-16 sm:py-24"
    >
      {/* Subtle section-specific radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8b5cf6]/[0.1] blur-[120px]"
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left column: copy & CTAs */}
        <div className="flex flex-col items-start lg:col-span-7">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#11111a]/80 px-3.5 py-1.5 backdrop-blur-md"
          >
            <HiOutlineSparkles className="h-3.5 w-3.5 text-[#22d3ee]" />
            <span className="font-mono text-xs tracking-wider text-[#22d3ee]">
              {portfolio.greeting}
            </span>
          </motion.div>

          <h1 className="font-heading text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-[4.25rem] lg:leading-[1.08]">
            <SplitText
              text={portfolio.name}
              mode="chars"
              stagger={0.035}
              immediate
              charClassName={
                prefersReduced
                  ? "gradient-text"
                  : "gradient-shimmer animate-shimmer"
              }
            />
          </h1>

          <div className="mt-4 flex min-h-[2.25rem] items-center font-heading text-xl font-semibold text-[#e5e7eb] sm:text-2xl">
            {prefersReduced ? (
              <span>{portfolio.roles[0]}</span>
            ) : (
              <TypeAnimation
                sequence={typeSequence}
                wrapper="span"
                speed={48}
                deletionSpeed={65}
                repeat={Infinity}
                className="text-[#e5e7eb]"
              />
            )}
          </div>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#9ca3af] sm:text-lg"
          >
            {portfolio.tagline}
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <GradientButton
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.("#projects");
              }}
            >
              <span>View Projects</span>
            </GradientButton>

            <GradientButton
              href={portfolio.resumeLink}
              variant="secondary"
              download="Jonnala-Pothana-Satish-Resume.pdf"
            >
              <HiOutlineArrowDownTray className="h-4 w-4 text-[#22d3ee]" />
              <span>Download Resume</span>
            </GradientButton>
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <span className="mr-1 font-mono text-xs uppercase tracking-widest text-[#9ca3af]">
              Connect
            </span>
            {portfolio.socials.map((social) => {
              const Icon = SOCIAL_ICON_MAP[social.type] || HiOutlineEnvelope;
              const isEmail = social.type === "email";
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target={isEmail ? undefined : "_blank"}
                  rel={isEmail ? undefined : "noreferrer"}
                  aria-label={social.name}
                  title={social.name}
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-[#11111a]/80 px-3.5 text-xs font-medium text-[#9ca3af] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22d3ee]/60 hover:text-white hover:shadow-[0_0_20px_-6px_rgba(34,211,238,0.6)]"
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="hidden sm:inline">{social.handle}</span>
                </a>
              );
            })}
          </motion.div>
        </div>

        {/* Right column: avatar with rotating gradient ring, float & parallax */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div
            style={{
              transform: prefersReduced
                ? undefined
                : `translate3d(${parallaxX}px, ${parallaxY}px, 0)`,
              transition: "transform 0.2s ease-out",
            }}
            className="relative flex items-center justify-center"
          >
            <div
              className={`relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80 ${
                prefersReduced ? "" : "animate-float"
              }`}
            >
              {/* Soft outer ambient glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-full bg-gradient-to-tr from-[#8b5cf6]/30 via-[#22d3ee]/20 to-[#f472b6]/30 blur-2xl"
              />

              {/* Rotating gradient ring */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 rounded-full bg-gradient-to-tr from-[#8b5cf6] via-[#22d3ee] to-[#f472b6] p-[3px] ${
                  prefersReduced ? "" : "animate-spin-slow"
                }`}
              >
                <div className="h-full w-full rounded-full bg-[#0a0a0f]" />
              </div>

              {/* Avatar image */}
              <div className="relative z-10 h-[calc(100%-14px)] w-[calc(100%-14px)] overflow-hidden rounded-full border border-white/10 bg-[#11111a]">
                <img
                  src={portfolio.photo}
                  alt={`${portfolio.name} portrait`}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll-down indicator */}
      <a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          onNavigate?.("#about");
        }}
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-xs font-mono text-[#9ca3af] transition-colors hover:text-white sm:flex"
      >
        <span className="tracking-widest uppercase text-[10px]">Scroll</span>
        <motion.span
          animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <HiOutlineArrowDown className="h-4 w-4 text-[#22d3ee]" />
        </motion.span>
      </a>
    </section>
  );
}
