import React, { useEffect, useRef, useState } from "react";
import { useAuth } from "../../context/AuthContext.jsx";

/**
 * Protected profile page also demonstrates uncontrolled form with refs for certain fields.
 */
export function SettingsProfile() {
  const { logout } = useAuth();
  const bioRef = useRef(null);
  const [profile, setProfile] = useState(() => ({
    name: "Avery Productivity",
    role: "Product Ops Lead",
    notifications: true,
  }));

  useEffect(() => {
    bioRef.current.value = "Focused on streamlining team workflows.";
  }, []);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setProfile((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    alert(`Saved profile for ${profile.name} with bio: ${bioRef.current.value}`);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <header className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-100">Profile</h2>
          <p className="text-sm text-slate-400">
            Combines controlled inputs (useState) with a ref-driven textarea to show both patterns.
          </p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="rounded-full border border-slate-600 px-4 py-2 text-xs text-slate-300 transition hover:border-rose-400 hover:text-rose-300"
        >
          Logout
        </button>
      </header>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className="space-y-2 text-sm">
          <span className="text-slate-300">Name</span>
          <input
            name="name"
            value={profile.name}
            onChange={handleChange}
            className="w-full rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-slate-100 focus:border-emerald-400 focus:outline-none"
          />
        </label>
        <label className="space-y-2 text-sm">
          <span className="text-slate-300">Role</span>
          <input
            name="role"
            value={profile.role}
            onChange={handleChange}
            className="w-full rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-slate-100 focus:border-emerald-400 focus:outline-none"
          />
        </label>
      </div>

      <label className="flex items-center gap-3 text-sm text-slate-300">
        <input
          type="checkbox"
          name="notifications"
          checked={profile.notifications}
          onChange={handleChange}
          className="h-5 w-5 rounded border-slate-600 text-emerald-500 focus:ring-emerald-400"
        />
        Email me a weekly summary to keep momentum
      </label>

      <label className="block text-sm text-slate-300">
        Bio (uncontrolled)
        <textarea
          ref={bioRef}
          rows={3}
          className="mt-1 w-full rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-slate-100 focus:border-emerald-400 focus:outline-none"
        />
      </label>

      <button
        type="submit"
        className="rounded-full bg-emerald-500 px-6 py-3 font-semibold text-white transition hover:bg-emerald-400"
      >
        Save changes
      </button>
    </form>
  );
}
