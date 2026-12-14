import { useMemo } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const initParticles = async (engine) => {
  await loadSlim(engine);
};

export default function ParticlesBackground() {
  const prefersReduced = useReducedMotion();

  const options = useMemo(
    () => ({
      fullScreen: { enable: false },
      fpsLimit: 60,
      detectRetina: true,
      interactivity: {
        events: {
          onHover: {
            enable: true,
            mode: "grab",
          },
          resize: {
            enable: true,
          },
        },
        modes: {
          grab: {
            distance: 140,
            links: {
              opacity: 0.25,
            },
          },
        },
      },
      particles: {
        color: {
          value: ["#8b5cf6", "#22d3ee", "#f472b6"],
        },
        links: {
          color: "#8b5cf6",
          distance: 135,
          enable: true,
          opacity: 0.12,
          width: 1,
        },
        move: {
          enable: true,
          speed: 0.45,
          direction: "none",
          random: true,
          straight: false,
          outModes: {
            default: "out",
          },
        },
        number: {
          density: {
            enable: true,
            area: 1100,
          },
          value: 34,
        },
        opacity: {
          value: { min: 0.15, max: 0.4 },
        },
        shape: {
          type: "circle",
        },
        size: {
          value: { min: 1, max: 2.2 },
        },
      },
    }),
    []
  );

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1]"
    >
      <ParticlesProvider init={initParticles}>
        <Particles id="tsparticles" options={options} className="h-full w-full" />
      </ParticlesProvider>
    </div>
  );
}
