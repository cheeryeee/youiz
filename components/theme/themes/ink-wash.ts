import { YouizTheme } from "../types";

export const inkWash: YouizTheme = {
  id: "ink-wash",
  name: "中国水墨",

  colors: {
    background: "#F5F0E8",
    surface: "#EDE6D6",
    surfaceBorder: "#C4B99A",
    primary: "#2C2C2C",
    text: "#1A1A1A",
    textMuted: "#7A7A6E",
    success: "#4A6741",
    danger: "#8B2500",
  },

  typography: {
    headline: { family: "'Noto Serif SC', serif", weight: 700, sizePx: 44 },
    body: { family: "'Noto Sans SC', sans-serif", weight: 400, sizePx: 20 },
    mono: { family: "'Noto Sans SC', sans-serif", weight: 400, sizePx: 16 },
    display: { family: "'Noto Serif SC', serif", weight: 900, sizePx: 64 },
  },

  motion: {
    springDamping: 20,
    springStiffness: 60,
    stepFps: null,
    entryStyle: "spring",
    overshoot: false,
  },

  shape: {
    borderRadius: 2,
    borderWidth: 1,
    shadowBlur: 12,
    glowRadius: 0,
  },

  texture: {
    grain: true,
    scanlines: false,
    dither: false,
  },
};
