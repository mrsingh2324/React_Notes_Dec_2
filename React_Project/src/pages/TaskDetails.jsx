import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  selectTaskById,
  selectTaskError,
  selectTaskStatus,
} from "../store/tasksSlice.js";
import { fetchNoteForTask } from "../api/httpClient.js";

/**
 * Demonstrates router params, memoization, and side-effects fetching additional info with axios.
 */
export function TaskDetailsPage() {
  const { id } = useParams();
  const task = useSelector((state) => selectTaskById(state, id));
  const status = useSelector(selectTaskStatus);
  const error = useSelector(selectTaskError);

  const [noteDetails, setNoteDetails] = useState(null);
  const [loadingNote, setLoadingNote] = useState(false);
  const [errorNote, setErrorNote] = useState(null);

  useEffect(() => {
    if (!task) return;

    let isCurrent = true;
    setLoadingNote(true);
    fetchNoteForTask(task.id).then(
      (data) => {
        if (isCurrent) {
          setNoteDetails(data);
          setErrorNote(null);
        }
      },
      (err) => {
        if (isCurrent) {
          setErrorNote(err.message);
        }
      }
    ).finally(() => {
      if (isCurrent) setLoadingNote(false);
    });

    return () => {
      isCurrent = false;
    };
  }, [task]);

  const summary = useMemo(() => {
    if (!task) return null;
    return {
      status: task.completed ? "Completed" : "Active",
      created: new Date(task.createdAt).toLocaleString(),
    };
  }, [task]);

  if (status === "loading") {
    return <p className="text-slate-400">Loading tasks…</p>;
  }

  if (error) {
    return <p className="text-rose-400">Could not load tasks: {error}</p>;
  }

  if (!task) {
    return (
      <div className="rounded-3xl border border-amber-500/40 bg-amber-500/10 p-6 text-amber-200">
        <h2 className="text-xl font-semibold">Task not found</h2>
        <p className="text-sm">Maybe it was archived — head back to the dashboard.</p>
      </div>
    );
  }

  return (
    <article className="space-y-6 rounded-3xl border border-slate-800 bg-slate-950/80 p-8">
      <header>
        <h1 className="text-3xl font-bold text-slate-50">{task.title}</h1>
        <p className="text-sm text-slate-400">This page highlights router params and axios usage.</p>
      </header>

      <dl className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
          <dt className="text-xs uppercase text-slate-500">Status</dt>
          <dd className="text-lg font-semibold text-emerald-400">{summary.status}</dd>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
          <dt className="text-xs uppercase text-slate-500">Created</dt>
          <dd className="text-lg font-semibold text-slate-200">{summary.created}</dd>
        </div>
      </dl>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <h2 className="text-xl font-semibold text-slate-100">Note details</h2>
        {loadingNote && <p className="text-slate-400">Fetching note…</p>}
        {errorNote && <p className="text-rose-400">Failed to load note: {errorNote}</p>}
        {noteDetails && (
          <div className="mt-4 space-y-2 text-sm text-slate-300">
            <p className="font-medium text-slate-200">{noteDetails.title}</p>
            <p className="text-slate-400">{noteDetails.body}</p>
          </div>
        )}
        {!loadingNote && !noteDetails && !errorNote && (
          <p className="text-slate-500">No extra details provided.</p>
        )}
      </section>
    </article>
  );
}
