// import React, { useCallback, useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom";
import { useDispatch } from "react-redux";
import { addTask } from "../../store/tasksSlice.js";

/**
 * Modal rendered through ReactDOM.createPortal to demonstrate portal usage.
 * It includes a simple form powered by controlled inputs and refs for focus management.
 */
export function AddTaskModal({ onClose }) {
  const dispatch = useDispatch();
  const titleRef = useRef(null);

  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault();
      if (!title.trim()) return;

      dispatch(addTask({ title: title.trim(), note: note.trim() }));
      onClose();
    },
    [dispatch, note, onClose, title]
  );

  const modalRoot = document.getElementById("modal-root");
  if (!modalRoot) return null;

  const modalContent = (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur">
      <div className="w-full max-w-lg rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
        <header className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-50">Capture a task</h2>
            <p className="text-sm text-slate-400">
              Controlled inputs show off React form handling; Redux dispatch stores the result globally.
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300 transition hover:border-rose-400 hover:text-rose-400"
          >
            Close ✕
          </button>
        </header>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block text-sm font-medium text-slate-200">
            Task title
            <input
              ref={titleRef}
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="mt-1 w-full rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-slate-100 focus:border-emerald-400 focus:outline-none focus:ring"
              placeholder="Draft status report, plan meeting, etc."
            />
            {/* file upload */}
            {/* <input type="" /> */}
          </label>

          <label className="block text-sm font-medium text-slate-200">
            Notes (optional)
            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              rows={3}
              className="mt-1 w-full rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-slate-100 focus:border-emerald-400 focus:outline-none focus:ring"
              placeholder="Add context or acceptance criteria to revisit later."
            />
          </label>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-slate-700 px-5 py-2 text-sm text-slate-300 transition hover:border-slate-500"
            >
              Cancel
            </button>
            <button
              // type="submit"
              onClick={handleSubmit}
              className="rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-400"
            >
              Save task
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  return ReactDOM.createPortal(modalContent, modalRoot);
}
