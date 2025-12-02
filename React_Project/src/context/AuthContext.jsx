import React, { createContext, useCallback, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

/**
 * Lightweight auth context that simulates protected routes.
 * In a real app you would integrate with an auth provider.
 */
export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return window.localStorage.getItem("ts-auth") === "true";
  });

  const login = useCallback(() => {
    setIsAuthenticated();
    window.localStorage.setItem("ts-auth", "true");
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    window.localStorage.setItem("ts-auth", "false");
  }, []);

  const value = useMemo(
    () => ({ isAuthenticated, login, logout }),
    [isAuthenticated, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
