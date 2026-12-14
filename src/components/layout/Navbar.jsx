import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";
import portfolio from "../../data/portfolio";
import { useScrollSpy } from "../../hooks/useScrollSpy";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import GradientButton from "../ui/GradientButton";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const SECTION_IDS = NAV_LINKS.map((item) => item.id);

export default function Navbar({ onNavigate }) {
  const activeId = useScrollSpy(SECTION_IDS, 180);
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleLinkClick = (event, id) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate?.(`#${id}`);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-white/[0.08] bg-[#0a0a0f]/75 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          {/* Monogram Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, "home")}
            className="group flex items-center gap-2.5 rounded-lg py-1 focus-visible:outline-none"
            aria-label={`${portfolio.name} — Back to top`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#11111a] font-heading text-sm font-bold tracking-wider text-white transition-all duration-300 group-hover:border-[#22d3ee]/60 group-hover:shadow-[0_0_20px_-4px_rgba(34,211,238,0.5)]">
              <span className="gradient-text">{portfolio.initials}</span>
            </span>
            <span className="hidden font-heading text-sm font-semibold tracking-tight text-[#e5e7eb] sm:inline-block">
              {portfolio.name}
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <ul
            className="hidden items-center gap-1 md:flex"
            onMouseLeave={() => setHoveredId(null)}
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              const isHighlighted = hoveredId ? hoveredId === link.id : isActive;

              return (
                <li key={link.id} className="relative">
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    onMouseEnter={() => setHoveredId(link.id)}
                    className={`relative block px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-white"
                        : "text-[#9ca3af] hover:text-[#e5e7eb]"
                    }`}
                  >
                    {link.label}
                    {isHighlighted && (
                      <motion.span
                        layoutId={prefersReduced ? undefined : "nav-underline"}
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#8b5cf6] via-[#22d3ee] to-[#f472b6]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <GradientButton
                href="#contact"
                onClick={(e) => handleLinkClick(e, "contact")}
                className="!px-5 !py-2 !text-xs font-semibold uppercase tracking-wider"
              >
                Hire Me
              </GradientButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#11111a]/80 text-[#e5e7eb] transition-colors hover:border-[#22d3ee]/50 active:scale-95 md:hidden"
            >
              <HiOutlineBars3 className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Full-Screen Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.25 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0a0a0f]/95 px-6 py-8 backdrop-blur-2xl md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-heading text-lg font-bold gradient-text">
                {portfolio.initials}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#11111a] text-[#e5e7eb]"
              >
                <HiOutlineXMark className="h-5 w-5" />
              </button>
            </div>

            <ul className="flex flex-col gap-5">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeId === link.id;
                return (
                  <motion.li
                    key={link.id}
                    initial={prefersReduced ? false : { opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05, duration: 0.3 }}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => handleLinkClick(e, link.id)}
                      className={`flex items-center gap-3 font-heading text-2xl font-semibold transition-colors ${
                        isActive ? "gradient-text" : "text-[#e5e7eb] hover:text-white"
                      }`}
                    >
                      <span className="font-mono text-xs text-[#22d3ee]">
                        0{idx + 1}
                      </span>
                      {link.label}
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <div className="border-t border-white/10 pt-6">
              <GradientButton
                href="#contact"
                onClick={(e) => handleLinkClick(e, "contact")}
                className="w-full"
              >
                Hire Me
              </GradientButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
