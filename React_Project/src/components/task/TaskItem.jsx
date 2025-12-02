import React, { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { deleteTask, toggleTask } from "../../store/tasksSlice.js";
import { Link } from "react-router-dom";

/**
 * Each task uses a checkbox ref and small hover state to demonstrate refs + local state.
 */
export const TaskItem = React.memo(function TaskItem({ task }) {
  const dispatch = useDispatch();
  const checkboxRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (task.completed && checkboxRef.current) {
      checkboxRef.current.setAttribute("aria-checked", "true");
    }
  }, [task.completed]);

  return (
    <li
      className="flex items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3 transition hover:border-emerald-500/60 hover:bg-slate-900"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div className="flex flex-1 items-center gap-3">
        <input
          ref={checkboxRef}
          type="checkbox"
          className="h-5 w-5 rounded border-slate-600 text-emerald-500 focus:ring-emerald-400"
          checked={task.completed}
          onChange={() => dispatch(toggleTask(task.id))}
        />
        <div>
          <p className={`text-sm font-medium text-slate-100 sm:text-base ${task.completed ? "line-through text-slate-500" : ""}`}>
            {task.title}
          </p>
          {task.note && <p className="text-xs text-slate-400">Note: {task.note}</p>}
          <Link
            to={`/tasks/${task.id}`}
            className="mt-1 inline-flex items-center text-xs text-emerald-300 hover:text-emerald-200"
          >
            View details →
          </Link>
        </div>
      </div>
      <div className="flex items-center gap-2 text-xs">
        <button
          onClick={() => dispatch(deleteTask(task.id))}
          className="rounded-full border border-slate-700 px-3 py-1 text-slate-300 transition hover:border-rose-400 hover:text-rose-400"
        >
          Delete
        </button>
        {isHovering && (
          <span className="hidden sm:block text-[0.6rem] uppercase tracking-widest text-slate-500">
            {new Date(task.createdAt).toLocaleDateString()}
          </span>
        )}
      </div>
    </li>
  );
});
