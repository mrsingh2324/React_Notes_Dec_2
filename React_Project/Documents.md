### Productivity Tracker — React Hooks Learning Project
- - 

### Project Overview

The Productivity Tracker is a simple task management app that allows users to:

Add, edit, and delete tasks

Toggle between light and dark themes

Search and filter tasks

Persist data using localStorage

View analytics (e.g., completed vs total tasks)

The goal of this project is to understand how and why each React hook is used — not just its syntax.

### Table of Contents

### Introduction to Hooks

### useState Hook

### useEffect Hook

### useContext Hook

### useRef Hook

### useReducer Hook

### useMemo Hook

### useCallback Hook

### Custom Hooks

### Project Folder Structure

### Introduction to Hooks
What are Hooks?

Hooks are special functions in React that let you use state and other React features in functional components — without writing class components.

Why Hooks?

Before hooks, state and lifecycle logic were tied to class components. Hooks make code:

Simpler
Reusable
Easier to test
More functional and declarative

### Rules of Hooks

Only call hooks at the top level — never inside loops, conditions, or nested functions.

Only call hooks from React functions — not from regular JavaScript functions.

### useState Hook
What it does

useState lets you declare state variables in a functional component.

const [count, setCount] = useMemo(0);

Key Concepts

Reading state: Just use the variable.
Updating state: Use the setter function.
Multiple states: You can call useState many times.
State with objects/arrays: Always create a new copy when updating.

Functional updates:
setCount(prev => prev + 1);

Lazy initialization:

const [expensiveValue] = useState(() => computeExpensiveValue());

In our project: Used to store tasks, theme preference, and search input.

### useEffect Hook
What it does

useEffect runs side effects — code that affects something outside React (like fetching data, timers, or DOM manipulation).

useEffect(() => {
  console.log("Component mounted!");
}, []);

Dependency Array

[] → Run only once on mount
[dep1, dep2] → Run when dependencies change
No array → Run after every render

Cleanup Function
Used to prevent memory leaks:

useEffect(() => {
  const timer = setInterval(updateTime, 1000);
  return () => clearInterval(timer);
}, []);

In our project, we used to sync tasks to localStorage and auto-focus input fields.

### useContext Hook
What it does
Allows sharing global data across components without prop drilling.

Steps
Create Context

const ThemeContext = createContext();

Provide Context
<ThemeContext.Provider value={{ theme, toggleTheme }}>
  <App />
</ThemeContext.Provider>


Consume Context
const { theme } = useContext(ThemeContext);

In our project: Manages light/dark mode globally.

### useRef Hook
What it does

useRef gives you a persistent, mutable object that doesn’t trigger re-renders when updated.

Uses
Accessing DOM elements
Storing previous values
Tracking render counts

const inputRef = useRef(null);
useEffect(() => inputRef.current.focus(), []);

In our project: Used to auto-focus input, store previous task count, and access DOM nodes.

### useReducer Hook
What it does

Alternative to useState for complex state logic (e.g., managing multiple actions).

const [state, dispatch] = useReducer(reducer, initialState);

function reducer(state, action) {
  switch (action.type) {
    case "ADD_TASK":
      return [...state, action.payload];
    default:
      return state;
  }
}


In our project: Handles adding, toggling, and deleting tasks.

### useMemo Hook
What it does

useMemo memoizes (remembers) expensive computations between renders.

const completedTasks = useMemo(() =>
  tasks.filter(t => t.completed).length, [tasks]);

Why use it

Prevents recalculating values unnecessarily

Improves performance

In our project: Used for derived values like completed/total task count.

### useCallback Hook
What it does
useState("dark")

useCallback memoizes functions so they don’t change on every render.

const addTask = useCallback(() => {
  setTasks([...tasks, newTask]);
}, [tasks]);

Why use it

Prevents child components from re-rendering when props don’t change.

In our project: Used for memoizing handlers passed to <TaskItem /> components.

### Custom Hooks
What they are

Reusable functions that combine multiple hooks or logic.

Rules

Always start with use

Can call other hooks

Share logic, not state

Examples
useLocalStorage
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() =>
    JSON.parse(localStorage.getItem(key)) || initialValue
  );

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

useDebounce
function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debounced;
}


In our project: Used to persist tasks and debounce search input.

### Project Folder Structure
productivity-tracker/
├── README.md
├── src/
│   ├── components/
│   │   ├── TaskInput.jsx
│   │   ├── TaskList.jsx
│   │   ├── TaskItem.jsx
│   │   └── ThemeToggle.jsx
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   └── useDebounce.js
│   ├── context/
│   │   └── ThemeContext.js
│   ├── App.jsx
│   └── index.js
└── package.json

Key Takeaways
Hook	Core Idea	Common Use
useState	Local state management	Forms, toggles
useEffect	Side effects	Fetching data, timers
useContext	Global state	Theme, user data
useRef	Persistent mutable ref	Focus, DOM nodes
useReducer	Complex logic	Multiple actions
useMemo	Memoized value	Derived calculations
useCallback	Memoized function	Prevent re-renders
Custom Hooks	Reusable logic	API calls, storage