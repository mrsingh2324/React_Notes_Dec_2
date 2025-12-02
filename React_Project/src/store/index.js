import { configureStore } from "@reduxjs/toolkit";
import tasksReducer from "./tasksSlice.js";

/**
 * ConfigureStore wires up Redux Toolkit with sensible defaults:
 * - redux-thunk already included for async actions
 * - devtools enabled in development
 */
export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
  },
});
