import React, { useReducer } from "react";

const initialPrefs = {
  weeklyDigest: true,
  focusMode: false,
  smartSuggestions: true,
};

function prefsReducer(state, action) {
  switch (action.type) {
    case "TOGGLE":
      return { ...state, [action.payload]: !state[action.payload] };
    default:
      return state;
  }
}

/**
 * useReducer keeps related toggles together so updates stay predictable.
 */
export function SettingsOverview() {
  const [preferences, dispatch] = useReducer(prefsReducer, initialPrefs);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-100">Workspace preferences</h2>
        <p className="text-sm text-slate-400">
          This section uses <code>useReducer</code> to manage toggle state in a tidy way.
        </p>
      </div>

      <ul className="space-y-4">
        {Object.entries(preferences).map(([key, value]) => (
          <li key={key} className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <div>
              <p className="font-medium text-slate-100">{key.replace(/([A-Z])/g, " $1")}</p>
              <p className="text-xs text-slate-500">State kept in a reducer for consistency across updates.</p>
            </div>
            <button
              onClick={() => dispatch({ type: "TOGGLE", payload: key })}
              className={`rounded-full px-4 py-2 text-sm transition ${
                value ? "bg-emerald-500 text-white" : "bg-slate-800 text-slate-300"
              }`}
            >
              {value ? "Enabled" : "Disabled"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
