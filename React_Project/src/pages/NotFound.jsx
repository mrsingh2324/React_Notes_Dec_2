import React from "react";
import { Link } from "react-router-dom";

export function NotFoundPage(props) {
  const {theme}   = props;
  return (
    <section className="flex flex-col items-center gap-6 rounded-3xl border border-slate-800 bg-slate-950/80 p-12 text-center">
      <h1 className="text-6xl font-black text-emerald-400">404</h1>
      <p className="max-w-md text-sm text-slate-400">
        This route drifted into the void. Use the button below to teleport back to the productivity hub.
      </p>
      <Link
        to="/"
        className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400"
      >
        Return home
      </Link>
    </section>
  );
}
