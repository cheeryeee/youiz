import React, { createContext, useContext } from "react";
import type { YouizTheme } from "./types";
import { darkTech } from "./themes/dark-tech";

const ThemeCtx = createContext<YouizTheme>(darkTech);

export const ThemeProvider: React.FC<{
  theme: YouizTheme;
  children: React.ReactNode;
}> = ({ theme, children }) => (
  <ThemeCtx.Provider value={theme}>{children}</ThemeCtx.Provider>
);

export const useTheme = (): YouizTheme => useContext(ThemeCtx);
