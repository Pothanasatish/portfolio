/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0f",
        surface: "#11111a",
        "surface-elevated": "#161623",
        border: "rgba(255, 255, 255, 0.08)",
        "text-primary": "#e5e7eb",
        "text-muted": "#9ca3af",
        violet: {
          accent: "#8b5cf6",
        },
        cyan: {
          accent: "#22d3ee",
        },
        pink: {
          accent: "#f472b6",
        },
      },
      fontFamily: {
        heading: ["Sora", "sans-serif"],
        sans: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      keyframes: {
        "aurora-drift-1": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "33%": { transform: "translate3d(6%, 4%, 0) scale(1.06)" },
          "66%": { transform: "translate3d(-4%, 6%, 0) scale(0.96)" },
        },
        "aurora-drift-2": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "33%": { transform: "translate3d(-6%, -5%, 0) scale(1.08)" },
          "66%": { transform: "translate3d(5%, -3%, 0) scale(0.95)" },
        },
        "aurora-drift-3": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(4%, -6%, 0) scale(1.05)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 50%" },
          "100%": { backgroundPosition: "-200% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "aurora-1": "aurora-drift-1 22s ease-in-out infinite",
        "aurora-2": "aurora-drift-2 26s ease-in-out infinite",
        "aurora-3": "aurora-drift-3 30s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin-slow 14s linear infinite",
      },
    },
  },
  plugins: [],
};
