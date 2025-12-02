import React, { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

/**
 * This page acts as a teaser for protected content and demonstrates useCallback.
 */
export function SettingsPreview() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleUnlock = useCallback(() => {
    if (isAuthenticated) {
      navigate("/settings/profile");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      login();
      setLoading(false);
      navigate("/settings/profile");
    }, 800);
  }, [isAuthenticated, login, navigate]);

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-semibold text-slate-100">Pro settings</h2>
        <p className="text-sm text-slate-400">
          Protected routes redirect unauthenticated users here. Use the button below to simulate logging in.
        </p>
      </header>

      <button
        onClick={handleUnlock}
        disabled={loading}
        className="rounded-full bg-emerald-500 px-6 py-3 text-white transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Logging you in…" : isAuthenticated ? "Go to profile" : "Unlock with demo login"}
      </button>
    </div>
  );
}
