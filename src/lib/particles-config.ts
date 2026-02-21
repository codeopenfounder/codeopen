import type { ISourceOptions } from "@tsparticles/slim";

export const neuralNetworkConfig: ISourceOptions = {
  fullScreen: { enable: false },
  background: { color: { value: "transparent" } },
  fpsLimit: 60,
  particles: {
    color: { value: "#00E5FF" },
    links: {
      color: "#7C5CFC",
      distance: 160,
      enable: true,
      opacity: 0.12,
      width: 1,
    },
    move: {
      enable: true,
      speed: 0.3,
      direction: "none",
      outModes: { default: "bounce" },
    },
    number: {
      density: { enable: true },
      value: 50,
    },
    opacity: {
      value: { min: 0.15, max: 0.45 },
    },
    shape: { type: "circle" },
    size: {
      value: { min: 1, max: 2.5 },
    },
  },
  interactivity: {
    events: {
      onHover: { enable: true, mode: "grab" },
    },
    modes: {
      grab: {
        distance: 140,
        links: { opacity: 0.25, color: "#00E5FF" },
      },
    },
  },
  detectRetina: true,
};
