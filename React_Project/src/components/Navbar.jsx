import React, { useCallback } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { ThemeToggle } from "./ThemeToggle.jsx";
import { Link } from "react-router-dom";

/**
 * Navbar exposes global navigation plus quick auth + theme actions.
 * The login button wires into AuthContext and redirects to the protected profile route on success.
 */
export function Navbar() {
  const { isAuthenticated, login, logout } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();

  const handleAuthClick = useCallback(() => {
    if (isAuthenticated) {
      logout();
      navigate("/", { replace: true });
    } else {
      login();
      navigate("/settings/profile", { replace: true });
    }
  }, [isAuthenticated, login, logout, navigate]);

  return (
    <nav className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 text-sm text-slate-300">
        <Link to="/" className="text-lg font-semibold text-emerald-300">
          TaskSphere
        </Link>
        <div className="flex items-center gap-3">
          <NavLink
            to="/"
            className={({ isActive }) => `rounded-full px-4 py-2 transition ${isActive ? "bg-emerald-500 text-white" : "hover:bg-slate-800"}`}
          >
            Home
          </NavLink>
          <Link
            to="/analytics"
            className={({ isActive }) => `rounded-full px-4 py-2 transition ${isActive ? "bg-emerald-500 text-white" : "hover:bg-slate-800"}`}
          >
            Analytics
          </Link>
          <NavLink
            to="/settings"
            className={({ isActive }) => `rounded-full px-4 py-2 transition ${isActive ? "bg-emerald-500 text-white" : "hover:bg-slate-800"}`}
          >
            Settings
          </NavLink>
          <ThemeToggle />
          <div className="flex items-center gap-2 rounded-full border border-slate-700 px-3 py-2 text-xs">
            <span>Theme: {theme}</span>
          </div>
          <button
            onClick={handleAuthClick}
            type="button"
            className="rounded-full border border-slate-700 px-4 py-2 text-xs transition hover:border-emerald-400 hover:text-emerald-300"
          >
            {isAuthenticated ? "Logout" : "Login"}
          </button>
        </div>
      </div>
    </nav>
  );
}
