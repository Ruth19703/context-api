import { createContext, useContext } from "react";

// Create Theme Context
export const ThemeContext = createContext(null);

// Custom hook
export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}