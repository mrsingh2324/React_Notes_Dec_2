import React from "react";
import { useTheme } from "../context/ThemeContext.jsx";

/**
 * useContext example: consume shared state without prop-drilling.
 */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const users = ['abc', 'def', 'ghi', 'jkl', 'mno', 'pqr', 'xyz'];

  return (
    <button
      onClick={toggleTheme}
      type="button"
      aria-label="Toggle theme"
      className="rounded-full border border-slate-700 px-4 py-2 text-xs text-slate-300 transition hover:border-emerald-400 hover:text-emerald-300"
    >
      {theme === "light" ? "🌞 Light" : "🌚 Dark"}
      
    </button>
  );
}

