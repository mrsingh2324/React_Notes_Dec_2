# TaskSphere — React Productivity Dashboard

TaskSphere is a compact, fully featured productivity hub designed to act as a living cheat sheet for modern React patterns. Every major concept requested in the specification is showcased in the source with inline comments so you can trace where and why a pattern is used.

## 🧭 Quick Start

```bash
npm install
npm run dev    # Start Vite dev server (http://localhost:5173 by default)
npm run build  # Production build (verified)
```

> **Build status:** `npm run build` completes successfully (see below for verification log).

## 🗂️ Project Structure

```
src/
├─ api/                # axios/http utilities
├─ components/
│  ├─ Layout.jsx       # Shell + ErrorBoundary + initial data fetch
│  ├─ Navbar.jsx
│  ├─ ProtectedRoute.jsx
│  ├─ StyledCard.jsx   # styled-components example
│  ├─ ThemeToggle.jsx  # Context consumer
│  ├─ ErrorBoundary.jsx# Class component lifecycle guards
│  ├─ modals/
│  │  └─ AddTaskModal.jsx   # Portal + forms
│  └─ task/
│     ├─ TaskItem.jsx  # React.memo + refs
│     └─ TaskList.jsx  # React.memo wrapper
├─ context/
│  ├─ AuthContext.jsx  # Protected route auth simulation
│  └─ ThemeContext.jsx # Dark/Light theme context
├─ pages/
│  ├─ Home.jsx         # Dashboard, lazy imports, filters
│  ├─ TaskDetails.jsx  # Router params + axios fetch
│  ├─ Analytics.jsx    # Derived analytics with useMemo
│  ├─ Settings.jsx     # Nested routes
│  ├─ NotFound.jsx
│  └─ settings/
│     ├─ Overview.jsx  # useReducer demo
│     ├─ Preview.jsx   # Protected route teaser
│     └─ Profile.jsx   # Controlled + uncontrolled forms, refs
├─ store/
│  ├─ index.js         # Redux Toolkit store
│  └─ tasksSlice.js    # createSlice + createAsyncThunk
├─ styles/
│  └─ analytics.module.css  # CSS Modules example
├─ hooks/
│  ├─ useDebounce.js
│  └─ useLocalStorage.js
├─ App.jsx             # React Router wiring
└─ main.jsx            # Provider tree (Redux + Context + Router)
```

## ✅ Feature & Concept Checklist

| Requirement | Where to Review |
| --- | --- |
| **React Router** (nested + protected routes) | `App.jsx`, `components/ProtectedRoute.jsx`, `pages/Settings.jsx`
| **Context API** | `context/ThemeContext.jsx`, `context/AuthContext.jsx`
| **Redux Toolkit basics** | `store/tasksSlice.js`, `store/index.js`
| **Async data (fetch)** | `store/tasksSlice.js` (`fetchTasks` thunk)
| **Async data (axios)** | `api/httpClient.js`, `pages/TaskDetails.jsx`
| **Forms & validation** | `components/modals/AddTaskModal.jsx`, `pages/settings/Profile.jsx`
| **Conditional rendering** | `components/task/TaskList.jsx`, `pages/Analytics.jsx`
| **List rendering w/ keys** | `components/task/TaskList.jsx`, `components/MotivationTips.jsx`
| **Component lifecycle** (class) | `components/ErrorBoundary.jsx`
| **Refs & DOM access** | `components/task/TaskItem.jsx`, `components/modals/AddTaskModal.jsx`, `pages/settings/Profile.jsx`
| **Portals** | `components/modals/AddTaskModal.jsx`
| **React.memo / useMemo / useCallback** | `components/task/*`, `pages/Home.jsx`, `pages/Analytics.jsx`
| **React.lazy + Suspense** | `pages/Home.jsx`, `App.jsx`
| **Performance tuning** | `hooks/useDebounce.js`, memoized selectors, filtered views
| **Tailwind styling** | Global in `index.css`, component classes throughout pages
| **Styled-components** | `components/StyledCard.jsx`
| **CSS Modules** | `styles/analytics.module.css`
| **Error boundaries** | `components/ErrorBoundary.jsx`
| **Protected routes** | `components/ProtectedRoute.jsx`, `pages/settings/Preview.jsx`
| **Theme switching** | `context/ThemeContext.jsx`, `components/ThemeToggle.jsx`

## 🧪 Testing & Verification

- `npm run build` — ✅ (see log below)
- Manual feature checklist:
  1. Launch dev server and open Home.
  2. Use **Add Task** (portal modal); verify Redux list updates and filters.
  3. Click a task to view **Task Details** (axios fetch for extra note).
  4. Explore **Analytics** for derived metrics.
  5. Visit **Settings → Preview**, trigger demo login to unlock protected **Profile**.
  6. Toggle theme, confirm Tailwind dark mode.

## 🧠 Concept Notes (Cheat Sheet)

- **Component lifecycle**: Class-based `ErrorBoundary` implements `getDerivedStateFromError` + `componentDidCatch` to illustrate legacy lifecycle hooks.
- **Performance hooks**: `useMemo` wraps derived datasets (e.g., analytics), `useCallback` memoizes handlers for `TaskItem`, `React.memo` wraps child lists, `React.lazy` defers non-critical UI.
- **State management**: Redux Toolkit handles global task state; Theme/Auth contexts manage shared UI concerns; local component state handles form input.
- **Styling mix**: Tailwind for layout, CSS Modules for scoped visual flair, styled-components for theme-aware cards.
- **Routing**: Nested routes keep Settings shell mounted; `ProtectedRoute` gates profile page using `AuthContext`.
- **Data layer**: `fetchTasks` uses the native Fetch API while `fetchNoteForTask` uses axios to demonstrate both approaches.

## 📦 Build Log

The latest production build output:

```
> npm run build
vite v5.4.21 building for production...
✓ 141 modules transformed.
dist/index.html                 0.47 kB
...
✓ built in 1.05s
```

Feel free to adapt the walkthrough above as your personal TaskSphere quick-reference. Every requirement from the specification is traceable via the files listed in the feature matrix.
