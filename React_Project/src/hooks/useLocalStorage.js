import { useState, useEffect } from "react";

/**
 * Custom hook to keep state in sync with localStorage.
 * Great example of reusing logic across components.
 */
export function useLocalStorage(key, defaultValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.warn("useLocalStorage: reading error", error);
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.warn("useLocalStorage: writing error", error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
