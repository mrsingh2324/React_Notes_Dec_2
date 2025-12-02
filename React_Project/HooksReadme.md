React Hooks Complete Notes


<!-- Introduction to Hooks -->

Hooks allow functional components to use state, lifecycle, and context features without converting them into class components.

<!-- What are Hooks -->
Hooks are special functions that let you “hook into” React features like 
state and lifecycle.

<!-- Rules of Hooks -->
Only call hooks at the top level (not inside loops, conditions, or nested functions).
Only call hooks from React function components or custom hooks.

<!-- Why Hooks Were Introduced -->
To eliminate the need for class components for state and lifecycle management.
To make it easier to reuse stateful logic.
To simplify complex lifecycle logic.


<!-- 1. useState Hook -->

The useState Hook lets you add state to functional components.

Concepts
Importing: import { useState } from "react";
Declaring: const [count, setCount] = useState(0);
Updating: setCount(count + 1)
Multiple states: You can use multiple useState calls.

Object/Array state: Update immutably using the spread operator.

Functional updates: setCount(prev => prev + 1)

Lazy initialization: useState(() => expensiveCalculation())

Example
const [user, setUser] = useState({ name: "", age: "" });

<!-- 2.useEffect Hook -->

Handles side effects in components such as data fetching, timers, or DOM updates.

Concepts

useEffect(() => {...}) runs after every render.

Dependency array controls when effect runs:

[] → runs once (mount only)

[dep] → runs when dependency changes

No array → runs on every render

Cleanup function prevents memory leaks.

useEffect(() => {
  const timer = setTimeout(fetchData, 1000);
  return () => clearTimeout(timer);
}, []);

Common Use Cases

Fetching data
Subscriptions / event listeners
Timers and intervals
Direct DOM manipulation


4. useContext Hook

Provides a way to share global data across components without prop drilling.
Concepts

Create context:

const ThemeContext = createContext();


Provide value:

<ThemeContext.Provider value={theme}>


Consume value:

const theme = useContext(ThemeContext);

Why Use It

Replaces prop drilling.

Centralizes global data such as theme, language, or user authentication.

5. useRef Hook

Returns a mutable ref object that persists across renders and does not cause re-renders.

Concepts

Create: const inputRef = useRef();

Access DOM: inputRef.current.focus();

Store values: prevCount.current = count;

Difference from useState: useRef does not trigger re-renders.

Common Use Cases

Managing focus or scroll position

Storing previous values

Accessing DOM elements directly

6. useReducer Hook

An alternative to useState for complex state logic and predictable state transitions.

Concepts

Syntax:

const [state, dispatch] = useReducer(reducer, initialState);


Reducer function:

function reducer(state, action) {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };
    default:
      return state;
  }
}


Can be combined with useContext for global state management.

When to Use

When state depends on previous values.

When managing multiple related state variables.

When you want Redux-like control.

7. useMemo Hook

Memoizes computed values to avoid recalculating them on every render.

Concepts

Syntax:

const result = useMemo(() => computeExpensiveValue(a, b), [a, b]);


Recomputes only when dependencies change.

Prevents unnecessary recalculations.

When to Use

For heavy or expensive computations.

For filtering or sorting large datasets.

8. useCallback Hook

Memoizes functions to prevent them from being recreated on each render.

Concepts

Syntax:

const handleClick = useCallback(() => doSomething(id), [id]);


Used with memoized child components (React.memo()).

Prevents unnecessary re-renders due to changing function references.

Difference

useMemo memoizes values.

useCallback memoizes functions.

9. Custom Hooks

Custom hooks are reusable functions that encapsulate React logic using other hooks.

Concepts

Naming: Must start with use (e.g., useFetch).

Purpose: Reuse logic between components.

Example:

function useFetch(url) {
  const [data, setData] = useState(null);
  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(setData);
  }, [url]);
  return data;
}


Usage:

const data = useFetch("/api/tasks");

Common Custom Hooks

useFetch – Data fetching

useLocalStorage – Local storage management

useDebounce – Delay updates for performance

useToggle – Toggle boolean state

Hook Lifecycle and Comparison Table
Lifecycle Need	Class Component Method	Hook Equivalent
Component Mount	componentDidMount()	useEffect(() => {...}, [])
Component Update	componentDidUpdate()	useEffect(() => {...}, [dep])
Component Unmount	componentWillUnmount()	useEffect(() => { return () => {...}; }, [])
Manage State	this.state, this.setState()	useState(), useReducer()
Access DOM	createRef()	useRef()
Global State	Redux / Context	useContext(), useReducer()
Performance	shouldComponentUpdate()	useMemo(), useCallback()
Hook Usage Guide
Scenario	Hook to Use
Manage simple component state	useState
Handle side effects (fetch, timers)	useEffect
Access or modify DOM directly	useRef
Share global app data	useContext
Handle complex state logic	useReducer
Optimize expensive calculations	useMemo
Optimize callback functions	useCallback
Reuse logic across components	Custom Hook