import React from "react";
import { TaskItem } from "./TaskItem.jsx";

/**
 * React.memo prevents unnecessary re-renders when parent state changes.
 */
export const TaskList = React.memo(function TaskList({ tasks }) {
  if (tasks.length === 0) {
    return (
      <div className="mt-6 rounded-2xl border border-dashed border-slate-700 p-10 text-center text-slate-500">
        No tasks match this filter — add something inspiring!
      </div>
    );
  }

  return (
    <ul className="mt-6 space-y-3">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
});
