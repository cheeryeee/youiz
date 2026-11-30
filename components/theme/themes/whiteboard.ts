import { YouizTheme } from "../types";

export const whiteboard: YouizTheme = {
  id: "whiteboard",
  name: "白板讲解",

  colors: {
    background: "#FAFAFA",
    surface: "#FFFFFF",
    surfaceBorder: "#E5E5E5",
    primary: "#2563EB",
    text: "#1F2937",
    textMuted: "#6B7280",
    success: "#16A34A",
    danger: "#DC2626",
  },

  typography: {
    headline: { family: "'Caveat', cursive", weight: 700, sizePx: 40 },
    body: { family: "'Caveat', cursive", weight: 400, sizePx: 24 },
    mono: { family: "'Caveat', cursive", weight: 400, sizePx: 20 },
    display: { family: "'Caveat', cursive", weight: 700, sizePx: 56 },
  },

  motion: {
    springDamping: 18,
    springStiffness: 100,
    stepFps: null,
    entryStyle: "linear",
    overshoot: false,
  },

  shape: {
    borderRadius: 4,
    borderWidth: 2,
    shadowBlur: 4,
    glowRadius: 0,
  },

  texture: {
    grain: true,
    scanlines: false,
    dither: false,
  },
};
