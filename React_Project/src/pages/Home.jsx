import React, { Suspense, useCallback, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { selectTasks } from "../store/tasksSlice.js";
import { useTheme } from "../context/ThemeContext.jsx";
import { AddTaskModal } from "../components/modals/AddTaskModal.jsx";
import { TaskList } from "../components/task/TaskList.jsx";
import { StyledCard } from "../components/StyledCard.jsx";
import analyticsStyles from "../styles/analytics.module.css";

const LazyMotivation = React.lazy(() => import("../components/MotivationTips.jsx"));

/**
 * Home dashboard stitches together many React features in one view.
 */
export function HomePage() {
  const tasks = useSelector(selectTasks);
  const { theme } = useTheme();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState("all");

  const openModal = useCallback(() => setIsModalOpen(true), []);
  const closeModal = useCallback(() => setIsModalOpen(false), []);

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case "completed":
        return tasks.filter((task) => task.completed);
      case "active":
        return tasks.filter((task) => !task.completed);
      default:
        return tasks;
    }
  }, [filter, tasks]);

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 text-slate-100 shadow-xl">
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-emerald-300/80">TaskSphere</p>
          <h1 className="text-4xl font-bold sm:text-5xl">
            Welcome back, productivity wizard!
          </h1>
        </div>
        <p className="max-w-3xl text-sm text-slate-300 sm:text-base">
          This dashboard intentionally showcases React Router, Context, Redux Toolkit, Suspense, portals,
          memoization, and more — glance around for short comments pointing to each concept.
        </p>
        <div className="flex flex-wrap gap-2 text-xs text-slate-400">
          <span className="rounded-full bg-slate-800 px-3 py-1">Theme: {theme}</span>
          <span className="rounded-full bg-slate-800 px-3 py-1">Tasks stored in Redux</span>
          <span className="rounded-full bg-slate-800 px-3 py-1">Modal rendered via portal</span>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
          <button
            onClick={openModal}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3 font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-400"
          >
            ➕ Add Task
          </button>
          <Link
            to="/analytics"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 px-6 py-3 font-semibold text-slate-100 transition hover:bg-slate-800"
          >
            📊 View Analytics
          </Link>
        </div>
      </header>

      <section className="rounded-3xl border border-slate-800 bg-slate-950/90 p-6 shadow-lg">
        <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-100">Your tasks</h2>
            <p className="text-sm text-slate-400">React.memo inside TaskList keeps renders snappy.</p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            {["all", "active", "completed"].map((option) => (
              <button
                key={option}
                onClick={() => setFilter(option)}
                className={`${
                  filter === option ? "bg-emerald-500 text-white" : "bg-slate-800 text-slate-300"
                } rounded-full px-4 py-2 transition`}
              >
                {option.toUpperCase()}
              </button>
            ))}
          </div>
        </header>

        <TaskList tasks={filteredTasks} />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <StyledCard >
          <h2>Why Redux Toolkit?</h2>
          <p>
            Centralizes task state, gives immutable updates via Immer, and exposes createAsyncThunk for side effects.
            This card is styled with <code>styled-components</code> to demonstrate CSS-in-JS.
          </p>
        </StyledCard>

        <section className={`rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-lg ${analyticsStyles.analyticsCard}`}>
          <header className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-50">Remote guidelines</h2>
              <p className="text-xs text-slate-400">Lazy-loaded via React.lazy + Suspense.</p>
            </div>
          </header>
          <Suspense fallback={<p className="text-slate-500">Loading tips…</p>}>
            <LazyMotivation />
          </Suspense>
        </section>
      </div>

      {isModalOpen && <AddTaskModal onClose={closeModal} />}
    </div>
  );
}
