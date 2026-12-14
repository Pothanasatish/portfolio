import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import {
  HiOutlineEnvelope,
  HiOutlineMapPin,
  HiOutlinePhone,
  HiOutlinePaperAirplane,
  HiOutlineArrowPath,
} from "react-icons/hi2";
import portfolio from "../../data/portfolio";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import SectionHeading from "../ui/SectionHeading";
import GlassCard from "../ui/GlassCard";
import GradientButton from "../ui/GradientButton";
import Reveal from "../ui/Reveal";

const SOCIAL_ICON_MAP = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  email: HiOutlineEnvelope,
};

function FloatingField({
  id,
  name,
  label,
  type = "text",
  value,
  onChange,
  error,
  multiline = false,
}) {
  const sharedClasses =
    "peer w-full rounded-xl border bg-[#0a0a0f]/70 px-4 pb-2.5 pt-6 text-sm text-[#e5e7eb] placeholder-transparent transition-colors focus:outline-none focus:ring-2 focus:ring-[#22d3ee]/60 " +
    (error
      ? "border-rose-400/70 focus:border-rose-400"
      : "border-white/10 focus:border-[#22d3ee]/60");

  return (
    <div>
      <div className="relative">
        {multiline ? (
          <textarea
            id={id}
            name={name}
            rows={4}
            value={value}
            onChange={onChange}
            placeholder={label}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            className={`${sharedClasses} resize-none`}
          />
        ) : (
          <input
            id={id}
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={label}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            className={sharedClasses}
          />
        )}
        <label
          htmlFor={id}
          className="pointer-events-none absolute left-4 top-2 text-[11px] font-medium text-[#9ca3af] transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-[#22d3ee]"
        >
          {label}
        </label>
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-rose-400">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const prefersReduced = useReducedMotion();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("submitting");
    window.setTimeout(() => {
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    }, 1100);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      {/* Section-specific pink/cyan ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/3 -z-10 h-80 w-80 rounded-full bg-[#f472b6]/[0.07] blur-[130px]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="06"
          label="Contact"
          title="Get in touch"
          subtitle="Have a project in mind, a role to discuss, or just want to say hello? Drop a message below."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Side Panel */}
          <Reveal className="lg:col-span-5">
            <GlassCard className="flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <h3 className="font-heading text-2xl font-bold text-white">
                  Let&apos;s work together
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9ca3af]">
                  I&apos;m always interested in hearing about ambitious front-end
                  challenges, full-stack products, and design-focused engineering
                  teams.
                </p>

                <div className="mt-8 space-y-4">
                  <a
                    href={`mailto:${portfolio.email}`}
                    className="flex items-center gap-3.5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5 transition-colors hover:border-[#22d3ee]/40"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#8b5cf6]/15 text-[#8b5cf6]">
                      <HiOutlineEnvelope className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#9ca3af]">
                        Email
                      </p>
                      <p className="text-sm font-medium text-white">
                        {portfolio.email}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`tel:${portfolio.phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-3.5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5 transition-colors hover:border-[#f472b6]/40"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f472b6]/15 text-[#f472b6]">
                      <HiOutlinePhone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#9ca3af]">
                        Phone
                      </p>
                      <p className="text-sm font-medium text-white">
                        {portfolio.phone}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3.5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#22d3ee]/15 text-[#22d3ee]">
                      <HiOutlineMapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#9ca3af]">
                        Location
                      </p>
                      <p className="text-sm font-medium text-white">
                        {portfolio.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-white/[0.06] pt-6">
                <p className="mb-3 font-mono text-xs uppercase tracking-wider text-[#9ca3af]">
                  Socials &amp; GitHub
                </p>
                <div className="flex flex-wrap gap-2.5">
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
                        className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 text-xs text-[#9ca3af] transition-all hover:-translate-y-0.5 hover:border-[#22d3ee]/50 hover:text-white"
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{social.shortName}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </GlassCard>
          </Reveal>

          {/* Glass Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <GlassCard className="p-6 sm:p-8" hoverLift={false}>
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={prefersReduced ? false : { opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[340px] flex-col items-center justify-center text-center"
                  >
                    <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/15">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-8 w-8 text-emerald-400"
                        aria-hidden="true"
                      >
                        <motion.path
                          d="M5 13l4 4L19 7"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={prefersReduced ? false : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.5, ease: "easeOut" }}
                        />
                      </svg>
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-white">
                      Message sent!
                    </h3>
                    <p className="mt-2 max-w-sm text-sm text-[#9ca3af]">
                      Thanks for reaching out. This is a demo form, so no email
                      was dispatched—but I&apos;d love to connect via the links
                      on the left.
                    </p>
                    <GradientButton
                      variant="secondary"
                      onClick={() => setStatus("idle")}
                      className="mt-6"
                    >
                      Send another message
                    </GradientButton>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    noValidate
                    onSubmit={handleSubmit}
                    initial={prefersReduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <FloatingField
                        id="contact-name"
                        name="name"
                        label="Your Name"
                        value={form.name}
                        onChange={handleChange}
                        error={errors.name}
                      />
                      <FloatingField
                        id="contact-email"
                        name="email"
                        type="email"
                        label="Email Address"
                        value={form.email}
                        onChange={handleChange}
                        error={errors.email}
                      />
                    </div>

                    <FloatingField
                      id="contact-message"
                      name="message"
                      label="Your Message"
                      value={form.message}
                      onChange={handleChange}
                      error={errors.message}
                      multiline
                    />

                    <div className="pt-2">
                      <GradientButton
                        type="submit"
                        disabled={status === "submitting"}
                        className="w-full sm:w-auto"
                      >
                        {status === "submitting" ? (
                          <>
                            <HiOutlineArrowPath className="h-4 w-4 animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <HiOutlinePaperAirplane className="h-4 w-4" />
                          </>
                        )}
                      </GradientButton>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
