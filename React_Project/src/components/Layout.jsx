import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Navbar } from "./Navbar.jsx";
import { ErrorBoundary } from "./ErrorBoundary.jsx";
import { fetchTasks, selectTaskStatus } from "../store/tasksSlice.js";
import { useTheme } from "../context/ThemeContext.jsx";

/**
 * Shared layout fetches initial data and renders the navigation shell.
 */
export function Layout() {
  const location = useLocation();
  const dispatch = useDispatch();
  const status = useSelector(selectTaskStatus);
  const { theme } = useTheme();

  const shellClass =
    theme === "dark"
      ? "bg-slate-950 text-slate-100"
      : "bg-slate-100 text-slate-900";

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchTasks());
    }
  }, [dispatch, status]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${shellClass}`}>
      <Navbar />
      <main className="mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-16 pt-10">
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>
      <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-500 transition-colors dark:border-slate-800 dark:text-slate-400">
        Built to showcase modern React patterns — explore the source comments for guided learning.
      </footer>
    </div>
  );
}
