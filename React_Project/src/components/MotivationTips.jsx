import React from "react";

/**
 * Lazily-loaded component to show a motivational snippet.
 * Simulates content you might fetch or compute on demand.
 */
export default function MotivationTips() {
  const tips = [
    "Batch similar tasks to stay in a maker's flow.",
    "Review analytics weekly to celebrate small wins.",
    "Use short notes to clarify the definition of done.",
  ];

  return (
    <ul className="mt-4 space-y-3 text-sm text-slate-300">
      {tips.map((tip, index) => (
        <li key={index} className="rounded-2xl border border-slate-800 bg-slate-900/60 px-4 py-3">
          {tip}
        </li>
      ))}
    </ul>
  );
}
