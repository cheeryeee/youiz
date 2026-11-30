import { YouizTheme } from "../types";

export const pixelRetro: YouizTheme = {
  id: "pixel-retro",
  name: "像素复古",

  colors: {
    background: "#1a1c2c",
    surface: "#333c57",
    surfaceBorder: "#566c86",
    primary: "#f4b41b",
    text: "#f0f0dc",
    textMuted: "#94b0c2",
    success: "#25b263",
    danger: "#b13e53",
  },

  typography: {
    headline: { family: "'Press Start 2P', monospace", weight: 400, sizePx: 24 },
    body: { family: "'Press Start 2P', monospace", weight: 400, sizePx: 12 },
    mono: { family: "'Press Start 2P', monospace", weight: 400, sizePx: 12 },
    display: { family: "'Press Start 2P', monospace", weight: 400, sizePx: 36 },
  },

  motion: {
    springDamping: 200,
    springStiffness: 300,
    stepFps: 8,
    entryStyle: "step",
    overshoot: false,
  },

  shape: {
    borderRadius: 0,
    borderWidth: 2,
    shadowBlur: 0,
    glowRadius: 0,
  },

  texture: {
    grain: false,
    scanlines: false,
    dither: true,
  },
};
