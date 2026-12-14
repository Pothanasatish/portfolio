import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import portfolio from "../../data/portfolio";
import { useReducedMotion } from "../../hooks/useReducedMotion";

export default function Preloader({ onComplete }) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      onComplete?.();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1850);

    return () => window.clearTimeout(timer);
  }, [prefersReduced, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0a0f]"
          aria-label="Loading portfolio"
        >
          <div className="relative flex flex-col items-center gap-5">
            <svg
              width="96"
              height="96"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="preloader-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="50%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#f472b6" />
                </linearGradient>
              </defs>
              {/* Outer rounded frame */}
              <motion.rect
                x="3"
                y="3"
                width="58"
                height="58"
                rx="15"
                stroke="url(#preloader-grad)"
                strokeWidth="2.2"
                initial={{ pathLength: 0, opacity: 0.3 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.05, ease: "easeInOut" }}
              />
              {/* Stylish P */}
              <motion.path
                d="M16 45V20H25.2C29.4 20 32.2 22.5 32.2 26.5C32.2 30.5 29.4 33 25.2 33H16"
                stroke="url(#preloader-grad)"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.85, delay: 0.2, ease: "easeInOut" }}
              />
              {/* Stylish S */}
              <motion.path
                d="M47.2 23.6C45.5 21.1 42.5 19.9 39.6 20.3C36.4 20.8 34.4 23 34.4 25.9C34.4 29 37.1 30.4 41.2 31.8C45.4 33.3 48 34.9 48 38.5C48 42.3 44.9 45 40.3 45C36.9 45 34.2 43.4 32.8 40.9"
                stroke="#e5e7eb"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, delay: 0.35, ease: "easeInOut" }}
              />
            </svg>

            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="font-mono text-xs uppercase tracking-[0.3em] text-[#9ca3af]"
            >
              {portfolio.name}
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
