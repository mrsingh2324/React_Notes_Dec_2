import { createAsyncThunk, createSlice, nanoid } from "@reduxjs/toolkit";
import axios from "axios";

/**
 * Async thunk showcasing the native fetch API.
 * We grab a few todos from jsonplaceholder to pre-populate the dashboard.
 */



export const fetchTasks = createAsyncThunk("tasks/fetchTasks", async () => {
  const response = await axios.get("https://jsonplaceholder.typicode.com/todos?_limit=5");
  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }
  const data = await response.json();
  return data.map((item) => ({
    id: `remote-${item.id}`,
    title: item.title,
    completed: Boolean(item.completed),
    createdAt: Date.now() - Math.floor(Math.random() * 1000000),
  }));
});

const tasksSlice = createSlice({
  name: "tasks",
  initialState: {
    items: [],
    status: "idle",
    error: null,
  },
  reducers: {
    addTask: {
      reducer(state, action) {
        state.items.unshift(action.payload);
      },
      prepare(task) {
        return {
          payload: {
            id: nanoid(),
            title: task.title,
            completed: false,
            createdAt: Date.now(),
            note: task.note ?? "",
          },
        };
      },
    },
    toggleTask(state, action) {
      const task = state.items.find((item) => item.id === action.payload);
      if (task) {
        task.completed = !task.completed;
      }
    },
    deleteTask(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    updateTask(state, action) {
      const { id, title, note } = action.payload;
      const task = state.items.find((item) => item.id === id);
      if (task) {
        task.title = title;
        task.note = note;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.status = "succeeded";
        const existingIds = new Set(state.items.map((item) => item.id));
        const incoming = action.payload.filter((task) => !existingIds.has(task.id));
        state.items = [...state.items, ...incoming];
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const { addTask, toggleTask, deleteTask, updateTask } = tasksSlice.actions;

export const selectTasks = (state) => state.tasks.items;
export const selectTaskById = (state, id) => state.tasks.items.find((task) => task.id === id);
export const selectTaskStatus = (state) => state.tasks.status;
export const selectTaskError = (state) => state.tasks.error;

export default tasksSlice.reducer;
