import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import { selectTasks } from "../store/tasksSlice.js";

/**
 * Analytics page leans on memoization and conditional rendering.
 */
export function AnalyticsPage() {
  const tasks = useSelector(selectTasks);

  const analytics = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((task) => task.completed).length;
    const active = total - completed;
    const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, completed, active, completionRate };
  }, [tasks]);

  const productivityCallout = useMemo(() => {
    if (analytics.completionRate === 100) {
      return "Perfect streak! Maintain momentum.";
    }
    if (analytics.completionRate >= 60) {
      return "Great job — you're staying on top of things.";
    }
    if (analytics.completionRate === 0) {
      return "Focus on finishing one small task to build momentum.";
    }
    return "You've got a healthy mix of active and completed tasks.";
  }, [analytics.completionRate]);

  return (
    <section className="space-y-8">
      <header className="rounded-3xl border border-slate-800 bg-slate-950/80 p-8 shadow-xl">
        <h1 className="text-3xl font-bold text-slate-50">Analytics</h1>
        <p className="mt-2 text-sm text-slate-400">
          Derived metrics are computed with <code>useMemo</code> to avoid recalculation unless dependencies change.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Tasks", value: analytics.total },
          { label: "Completed", value: analytics.completed },
          { label: "Active", value: analytics.active },
          { label: "Completion", value: `${analytics.completionRate}%` },
        ].map((item) => (
          <article
            key={item.label}
            className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 text-slate-100 shadow-lg bg-gray-900"
          >
            <h2 className="text-sm uppercase tracking-[0.3em] text-slate-500">{item.label}</h2>
            <p className="mt-4 text-3xl font-semibold text-emerald-400">{item.value}</p>
          </article>
        ))}
      </div>

      <section className="grid gap-6 lg:grid-cols-[2fr_3fr]">
        <article className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="text-xl font-semibold text-slate-100">Performance insight</h2>
          <p className="mt-3 text-sm text-slate-300">{productivityCallout}</p>
        </article>

        <article className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="text-xl font-semibold text-slate-100">Task timeline</h2>
          <p className="text-sm text-slate-400">
            This placeholder could be replaced by a D3 or Recharts visualization. For now, it highlights how you'd
            progressively enhance the dashboard with additional data sources.
          </p>
          <ul className="mt-4 space-y-2 text-xs text-slate-500">
            {tasks.slice(0, 5).map((task) => (
              <li key={task.id} className="rounded-2xl border border-slate-800 bg-slate-950/60 px-3 py-2">
                {new Date(task.createdAt).toLocaleDateString()} — {task.title.slice(0, 50)}
              </li>
            ))}
            {tasks.length === 0 && <li>No tasks yet — add some from the dashboard.</li>}
          </ul>
        </article>
      </section>
    </section>
  );
}
