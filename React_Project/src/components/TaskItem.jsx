import React, { useState, useEffect, useRef } from "react";

/**
 * Child component demonstrates React.memo (implicit via export) + memoized callback usage.
 * It keeps its own local editing UI to stay beginner-friendly.
 */
export const TaskItem = React.memo(function TaskItem({ task, onToggle, onDelete, onStartEdit }) {
  const [isHovering, setIsHovering] = useState(false);
  const checkboxRef = useRef(null);

  // Example of focusing a checkbox when a task becomes completed for the first time.
  useEffect(() => {
    if (task.completed && checkboxRef.current) {
      checkboxRef.current.setAttribute("aria-checked", "true");
    }
  }, [task.completed]);

  return (
    <li
      className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 shadow-sm transition hover:shadow-md"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <label className="flex items-center gap-3 text-sm sm:text-base">
        <input
          ref={checkboxRef}
          type="checkbox"
          className="h-5 w-5 rounded border-slate-300 text-emerald-500 focus:ring-emerald-400"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span className={task.completed ? "line-through text-slate-500" : "font-medium"}>{task.name}</span>
      </label>
      <div className="flex items-center gap-2 text-xs sm:text-sm">
        <button
          onClick={() => onStartEdit(task)}
          className="rounded-md border border-slate-300 dark:border-slate-600 px-3 py-1 hover:bg-slate-100 dark:hover:bg-slate-700"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="rounded-md bg-rose-500 px-3 py-1 font-semibold text-white shadow hover:bg-rose-600"
        >
          Delete
        </button>
        {isHovering && (
          <span className="hidden sm:inline text-slate-400">ID: {task.id}</span>
        )}
      </div>
    </li>
  );
});
