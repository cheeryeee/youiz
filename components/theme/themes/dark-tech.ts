import { YouizTheme } from "../types";

export const darkTech: YouizTheme = {
  id: "dark-tech",
  name: "暗色科技",

  colors: {
    background: "#111827",
    surface: "#1F2937",
    surfaceBorder: "#374151",
    primary: "#F97316",
    text: "#F9FAFB",
    textMuted: "#6B7280",
    success: "#10B981",
    danger: "#EF4444",
  },

  typography: {
    headline: { family: "Inter, sans-serif", weight: 700, sizePx: 42 },
    body: { family: "Inter, sans-serif", weight: 400, sizePx: 20 },
    mono: { family: "JetBrains Mono, monospace", weight: 500, sizePx: 16 },
    display: { family: "Inter Tight, sans-serif", weight: 800, sizePx: 64 },
  },

  motion: {
    springDamping: 12,
    springStiffness: 120,
    stepFps: null,
    entryStyle: "spring",
    overshoot: true,
  },

  shape: {
    borderRadius: 12,
    borderWidth: 1,
    shadowBlur: 20,
    glowRadius: 20,
  },

  texture: {
    grain: false,
    scanlines: false,
    dither: false,
  },
};
