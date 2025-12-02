import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import { StyledCard } from "../components/StyledCard.jsx";

/**
 * Settings route demonstrates nested routing with an index + child routes.
 */
export function SettingsPage() {
  const links = [
    { to: "/settings", label: "Overview", end: true },
    { to: "/settings/preview", label: "Preview" },
    { to: "/settings/profile", label: "Profile (Protected)" },
  ];

  return (
    <section className="space-y-8">
      <header className="rounded-3xl border border-slate-800 bg-slate-950/80 p-8 shadow-xl">
        <h1 className="text-3xl font-bold text-slate-50">Settings</h1>
        <p className="mt-2 text-sm text-slate-400">
          This route uses nested routing. Links below update the <code>&lt;Outlet&gt;</code> without unmounting the shell.
        </p>
      </header>

      <nav className="flex flex-wrap gap-3">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `rounded-full px-5 py-2 text-sm transition ${
                isActive ? "bg-emerald-500 text-white" : "bg-slate-900/70 text-slate-300 hover:bg-slate-900"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <StyledCard theme={"dark"}>
        <h2>Why nested routes?</h2>
        <p>
          They let us keep shared layout (header + tabs) in one place while swapping the content below. Perfect for
          dashboards with persistent navigation.
        </p>
      </StyledCard>

      <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-6 shadow-inner">
        <Outlet />
      </div>
    </section>
  );
}
