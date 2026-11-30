import { YouizTheme } from "../types";

export const financeData: YouizTheme = {
  id: "finance-data",
  name: "财经数据",

  colors: {
    background: "#0F172A",
    surface: "#1E293B",
    surfaceBorder: "#334155",
    primary: "#3B82F6",
    text: "#F8FAFC",
    textMuted: "#94A3B8",
    success: "#22C55E",
    danger: "#EF4444",
  },

  typography: {
    headline: { family: "Inter, sans-serif", weight: 700, sizePx: 48 },
    body: { family: "Inter, sans-serif", weight: 400, sizePx: 22 },
    mono: { family: "JetBrains Mono, monospace", weight: 600, sizePx: 36 },
    display: { family: "Inter Tight, sans-serif", weight: 800, sizePx: 72 },
  },

  motion: {
    springDamping: 15,
    springStiffness: 80,
    stepFps: null,
    entryStyle: "spring",
    overshoot: false,
  },

  shape: {
    borderRadius: 8,
    borderWidth: 1,
    shadowBlur: 0,
    glowRadius: 0,
  },

  texture: {
    grain: false,
    scanlines: false,
    dither: false,
  },
};
