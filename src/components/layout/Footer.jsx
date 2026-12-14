import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { HiOutlineEnvelope, HiOutlineArrowUp } from "react-icons/hi2";
import portfolio from "../../data/portfolio";

const SOCIAL_ICON_MAP = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  email: HiOutlineEnvelope,
};

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onBackToTop }) {

  return (
    <footer className="relative z-10 mt-20 pb-10 pt-8">
      {/* Gradient divider */}
      <div
        aria-hidden="true"
        className="mx-auto mb-10 h-px max-w-6xl bg-gradient-to-r from-transparent via-[#8b5cf6]/50 to-transparent"
      />

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <span className="font-heading text-sm font-semibold text-[#e5e7eb]">
            {portfolio.name}
          </span>
          <p className="text-xs text-[#9ca3af]">
            &copy; {CURRENT_YEAR} {portfolio.name}. Crafted with React &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex items-center gap-3">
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
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#11111a]/80 text-[#9ca3af] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22d3ee]/50 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onBackToTop?.()}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#11111a]/80 px-4 py-2 text-xs font-medium text-[#e5e7eb] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8b5cf6]/60 hover:text-white"
          aria-label="Back to top"
        >
          <span>Back to top</span>
          <HiOutlineArrowUp className="h-3.5 w-3.5 text-[#22d3ee]" />
        </button>
      </div>
    </footer>
  );
}
