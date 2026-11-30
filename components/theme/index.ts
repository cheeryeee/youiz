export type { YouizTheme } from "./types";
export { ThemeProvider, useTheme } from "./ThemeContext";

export { darkTech } from "./themes/dark-tech";
export { pixelRetro } from "./themes/pixel-retro";
export { financeData } from "./themes/finance-data";
export { inkWash } from "./themes/ink-wash";
export { whiteboard } from "./themes/whiteboard";

import { darkTech } from "./themes/dark-tech";
import { pixelRetro } from "./themes/pixel-retro";
import { financeData } from "./themes/finance-data";
import { inkWash } from "./themes/ink-wash";
import { whiteboard } from "./themes/whiteboard";
import type { YouizTheme } from "./types";

export const themeRegistry: Record<string, YouizTheme> = {
  "dark-tech": darkTech,
  "pixel-retro": pixelRetro,
  "finance-data": financeData,
  "ink-wash": inkWash,
  "whiteboard": whiteboard,
};
