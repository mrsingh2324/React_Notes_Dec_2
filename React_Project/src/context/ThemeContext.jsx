import React, { createContext, useContext, useEffect, useMemo, useCallback } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage.js";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  // Persist theme preference using our reusable localStorage hook.
  const [theme, setTheme] = useLocalStorage("pt-theme", "light");
  

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, [setTheme]);

  // Side effect: flip a class on <html> so Tailwind can style via the dark variant.
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

  },[theme]);

  // useEffect(() => {
  //   const data = setTheme(fetch("https://jsonplaceholder.typicode.com/posts"));
  //   console.log(data.json());
  // },[]);
  
  

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
