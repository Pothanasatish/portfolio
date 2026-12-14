import { lazy, Suspense, useCallback, useEffect, useRef } from "react";
import Lenis from "lenis";
import AuroraBackground from "./components/effects/AuroraBackground";
import GridBackground from "./components/effects/GridBackground";
import NoiseOverlay from "./components/effects/NoiseOverlay";
import Spotlight from "./components/effects/Spotlight";
import Cursor from "./components/ui/Cursor";
import Preloader from "./components/layout/Preloader";
import ScrollProgress from "./components/layout/ScrollProgress";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Certifications from "./components/sections/Certifications";
import Contact from "./components/sections/Contact";
import { useReducedMotion } from "./hooks/useReducedMotion";

const ParticlesBackground = lazy(() =>
  import("./components/effects/ParticlesBackground")
);

export default function App() {
  const prefersReduced = useReducedMotion();
  const lenisRef = useRef(null);

  useEffect(() => {
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReduced]);

  const scrollToTarget = useCallback(
    (target) => {
      if (lenisRef.current && !prefersReduced) {
        lenisRef.current.scrollTo(target, { offset: -64 });
        return;
      }

      if (target === 0) {
        window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
        return;
      }

      const id = typeof target === "string" ? target.replace(/^#/, "") : "";
      const el = id ? document.getElementById(id) : null;
      if (el) {
        el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
      }
    },
    [prefersReduced]
  );

  return (
    <div className="relative min-h-screen bg-[#0a0a0f] text-[#e5e7eb]">
      <Preloader />
      <ScrollProgress />
      <Cursor />

      {/* Ambient background layers */}
      <AuroraBackground />
      <GridBackground />
      <Suspense fallback={null}>
        <ParticlesBackground />
      </Suspense>
      <Spotlight />
      <NoiseOverlay />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar onNavigate={scrollToTarget} />

        <main className="flex-1">
          <Hero onNavigate={scrollToTarget} />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Certifications />
          <Contact />
        </main>

        <Footer onBackToTop={() => scrollToTarget(0)} />
      </div>
    </div>
  );
}
