import { motion } from "framer-motion";
import { useReducedMotion } from "../../hooks/useReducedMotion";

export default function SplitText({
  text,
  mode = "words",
  delay = 0,
  stagger = 0.045,
  className = "",
  charClassName = "",
  immediate = false,
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  const tokens = mode === "chars" ? Array.from(text) : text.split(" ");

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.span
      variants={containerVariants}
      initial="hidden"
      {...(immediate
        ? { animate: "visible" }
        : { whileInView: "visible", viewport: { once: true, amount: 0.25 } })}
      className={`inline-block ${className}`}
    >
      {tokens.map((token, idx) => (
        <motion.span
          key={`${token}-${idx}`}
          variants={itemVariants}
          className={`inline-block ${charClassName}`}
        >
          {token === " " ? "\u00A0" : token}
          {mode === "words" && idx < tokens.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </motion.span>
  );
}
