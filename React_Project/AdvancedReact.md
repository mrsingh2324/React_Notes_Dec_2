Installing react-router-dom
# npm
npm install react-router-dom

# yarn
yarn add react-router-dom

<!-- BrowserRouter vs HashRouter -->
<!-- BrowserRouter -->
Uses HTML5 history API (pushState) — clean URLs (/about).
Requires server configuration so all routes serve your index.html (SPA fallback).

<!-- HashRouter -->
Uses URL hash (/#/about). Works without server config.
Good for static hosting that cannot be configured for SPA routing.


Basic setup (top-level)
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./AppRoutes";

function App(){
  return (
    <BrowserRouter>
        <Routes>
            <Route path="*" element={<AppRoutes/>} />
        </Routes>
    </BrowserRouter>
  );
}

Routes and Route components

Routes replaces Switch from earlier versions.

Route has path and element props.

import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import About from "./About";

export default function AppRoutes(){
  return (
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/about" element={<About/>} />
    </Routes>
  );
}

Path matching

Static: /about
Params: /users/:id → matches /users/42

Optional params are not native; use multiple routes if needed.

Wildcard / catch-all: * matches the rest (useful for 404s or nested catches).

Navigate (redirect)

Replace older <Redirect />.

Can be used in JSX or inside effects via useNavigate.

import { Navigate } from "react-router-dom";

// In JSX
<Route path="/old" element={<Navigate to="/new" replace />} />

Link vs NavLink

Link — basic client-side navigation.

NavLink — like Link but provides active state; you can style based on isActive.

import { NavLink } from "react-router-dom";

<NavLink
  to="/about"
  className={({ isActive }) => isActive ? "active" : undefined}
>
  About
</NavLink>

useNavigate hook (programmatic navigation)
import { useNavigate } from "react-router-dom";

function Login(){
  const navigate = useNavigate();

  function onSuccess(){
    // push
    navigate("/dashboard");

    // replace (no back history)
    // navigate("/dashboard", { replace: true });

    // pass state
    // navigate("/dashboard", { state: { from: "login" } });
  }
}

useParams (access URL params)
import { useParams } from "react-router-dom";

function User(){
  const { id } = useParams(); // id from /users/:id
  return <div>User ID: {id}</div>;
}

useLocation (location object)

Gives { pathname, search, hash, state, key }.

import { useLocation } from "react-router-dom";

function Page(){
  const loc = useLocation();
  // loc.state if navigated with state
  return <div>Path: {loc.pathname}</div>;
}

useSearchParams (query string)
import { useSearchParams } from "react-router-dom";

function SearchPage(){
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q") ?? "";

  function setQuery(newQ){
    setSearchParams({ q: newQ });
  }

  return <div>Query: {q}</div>;
}


Notes:

searchParams is a URLSearchParams-like object.

setSearchParams replaces or updates query string.

Nested routes & Outlet

Parent route renders shared layout; children render into <Outlet/>.

// DashboardLayout.jsx
import { Outlet, Link } from "react-router-dom";
export default function DashboardLayout(){
  return (
    <div>
      <nav><Link to="profile">Profile</Link></nav>
      <main><Outlet /></main>
    </div>
  );
}

// AppRoutes.jsx
<Routes>
  <Route path="/dashboard" element={<DashboardLayout/>}>
    <Route index element={<DashboardHome/>} />         {/* /dashboard */}
    <Route path="profile" element={<Profile/>} />     {/* /dashboard/profile */}
    <Route path="settings" element={<Settings/>} />   {/* /dashboard/settings */}
  </Route>
</Routes>

Protected routes (auth guarding)

Implement using wrapper route that checks auth and either Outlet or Navigate.

// ProtectedRoute.jsx
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute({ isAuthenticated }) {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}

// usage
<Routes>
  <Route element={<ProtectedRoute isAuthenticated={auth.isLoggedIn} />}>
    <Route path="/profile" element={<Profile/>} />
    <Route path="/settings" element={<Settings/>} />
  </Route>
  <Route path="/login" element={<Login/>} />
</Routes>


Tip: Use context (AuthContext) to get auth state rather than prop drilling.

404 pages (catch-all route)

Use path="*" as the last route to catch unmatched routes.

<Routes>
  {/* other routes */}
  <Route path="*" element={<NotFound />} />
</Routes>

Programmatic navigation patterns & passing state

navigate("/path", { replace: true })
navigate("/logout", { state: { from: "/login" } })
Access passed state with const location = useLocation(); location.state
Example: After login, redirect back to location the user tried to access:

// Login.jsx
const location = useLocation();
const navigate = useNavigate();
const from = location.state?.from?.pathname || "/";

function handleLogin(){
  // ...auth logic
  navigate(from, { replace: true });
}

// ProtectedRoute redirects with state:
return <Navigate to="/login" state={{ from: location }} replace />;



Context API
Why Context API?

Used for global state management without prop drilling.

Ideal for smaller apps or when only a few components need shared data.

Global State Management with Context
Step 1: Create a Context
import { createContext } from "react";

export const ThemeContext = createContext();

Step 2: Create a Provider
import { useState } from "react";
import { ThemeContext } from "./ThemeContext";

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

Step 3: Wrap the App
import { ThemeProvider } from "./ThemeProvider";
import AppRoutes from "./AppRoutes";

function App() {
  return (
    <ThemeProvider>
      <AppRoutes />
    </ThemeProvider>
  );
}

Step 4: Consume Context (in any component)

Using useContext Hook:

import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header className={theme === "light" ? "light" : "dark"}>
      <h1>Current Theme: {theme}</h1>
      <button onClick={toggleTheme}>Toggle</button>
    </header>
  );
}

Advantages

Avoids prop drilling

Easy to use for small to medium apps

Built-in and doesn’t need extra libraries

Limitations

Re-renders all consumers when the context value changes

Not efficient for large-scale apps with frequent updates

In that case, use Redux or Zustand

2. Redux Basics

Redux provides a central store that holds the entire app’s state, and components interact with it using actions and reducers.

Core Concepts
Concept	Description
Store	Centralized state container
Action	Plain JS object describing what happened
Reducer	Function that updates state based on action type
Dispatch	Sends an action to the store
Selector	Function to read data from store
useSelector	Hook to read store state in components
useDispatch	Hook to send actions (dispatch)
Step-by-Step Example
Step 1: Install Redux + React bindings
npm install redux react-redux

Step 2: Create a Reducer
// counterReducer.js
const initialState = { count: 0 };

export default function counterReducer(state = initialState, action) {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };
    case "DECREMENT":
      return { count: state.count - 1 };
    default:
      return state;
  }
}

Step 3: Create a Store
// store.js
import { createStore } from "redux";
import counterReducer from "./counterReducer";

const store = createStore(counterReducer);
export default store;

Step 4: Wrap the App
import { Provider } from "react-redux";
import store from "./store";
import Counter from "./Counter";

function App() {
  return (
    <Provider store={store}>
      <Counter />
    </Provider>
  );
}

Step 5: Use Redux in a Component
import { useSelector, useDispatch } from "react-redux";

function Counter() {
  const count = useSelector((state) => state.count);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => dispatch({ type: "INCREMENT" })}>+</button>
      <button onClick={() => dispatch({ type: "DECREMENT" })}>-</button>
    </div>
  );
}

<!-- Redux Toolkit (RTK) Basics -->
Redux Toolkit simplifies Redux setup and removes boilerplate.

Install
npm install @reduxjs/toolkit react-redux

Store
The store is like a big container or database that holds your app’s state (data).

It’s the single source of truth, meaning all your app data stays in one place.

Example:

// store.js
import { createStore } from "redux";
import counterReducer from "./counterReducer";

const store = createStore(counterReducer);
export default store;

So instead of each component having its own state, the store keeps everything organized in one spot.

2. Actions

An action is just a message you send to the store saying what happened.

Example: “Hey Redux, increase the counter by 1!”

Each action is just an object with a type:

{ type: "INCREMENT" }
{ type: "DECREMENT" }


You can think of actions as commands that tell Redux what to do.

3. Reducers

A reducer is a pure function that decides how the store’s state should change when an action happens.

It takes the current state and the action, and returns the new state.

Think of it like a rule book for your app’s data.

Example:

const initialState = { count: 0 };

function counterReducer(state = initialState, action) {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };
    case "DECREMENT":
      return { count: state.count - 1 };
    default:
      return state;
  }
}


So, if you send an “INCREMENT” action, the reducer adds 1 to the count.

4. Dispatch

dispatch is the function that sends an action to the store.

When you “dispatch” something, you’re basically saying:

“Hey Redux, do this action.”

Example:

dispatch({ type: "INCREMENT" });


Redux then runs your reducer to update the state accordingly.

5. useSelector and useDispatch Hooks

In React, we use two hooks to work with Redux inside components:

useSelector

Lets you read data from the store.

Think of it as: “Hey Redux, give me the latest count.”

Example:

const count = useSelector((state) => state.count);

useDispatch

Lets you send actions to the store.

Think of it as: “Hey Redux, do this!”

Example:

const dispatch = useDispatch();
dispatch({ type: "INCREMENT" });


So, these two hooks let you get data and update data from anywhere in your app.

6. Redux Toolkit Basics

Redux Toolkit (RTK) is the modern, simplified version of Redux.

It helps you avoid writing too much code (called “boilerplate”) and makes Redux setup much easier.

Instead of manually writing actions and reducers separately, RTK combines them using something called a slice.

Example:

import { createSlice, configureStore } from "@reduxjs/toolkit";

// Step 1: Create a slice
const counterSlice = createSlice({
  name: "counter",
  initialState: { count: 0 },
  reducers: {
    increment: (state) => { state.count += 1; },
    decrement: (state) => { state.count -= 1; },
  },
});

// Step 2: Export actions and reducer
export const { increment, decrement } = counterSlice.actions;

// Step 3: Create the store
const store = configureStore({ reducer: counterSlice.reducer });
export default store;





<!--  -->
<!-- Now in your component: -->

import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "./counterSlice";

function Counter() {
  const count = useSelector((state) => state.count);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import axios from "axios";

/*
----------------------------------------------------------
  API Integration Demo — Covers:
  - Fetch API
  - Axios
  - GET / POST / PUT / DELETE
  - Loading & Error States
  - Displaying Data
  - Environment Variables (.env)
  - Proxy Setup (Development)
  - Notes on CORS solutions
----------------------------------------------------------
*/

// Base URL (from .env or fallback)
const API_URL = process.env.REACT_APP_API_URL || "https://jsonplaceholder.typicode.com";

export default function ApiIntegrationDemo() {
  // State variables
  const [users, setUsers] = useState([]);
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // FETCH API — Simple GET request
  useEffect(() => {
    setLoading(true);
    fetch(`${API_URL}/users`)
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => setUsers(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // AXIOS — Example CRUD operations
  const handleAxiosGet = async () => {
    setError("");
    try {
      const res = await axios.get(`${API_URL}/posts/1`);
      setPost(res.data);
    } catch (err) {
      handleAxiosError(err);
    }
  };

  const handleAxiosPost = async () => {
    setError("");
    try {
      const res = await axios.post(`${API_URL}/posts`, {
        title: "New Post",
        body: "This is a new post created using Axios.",
        userId: 1,
      });
      setPost(res.data);
    } catch (err) {
      handleAxiosError(err);
    }
  };

  const handleAxiosPut = async () => {
    setError("");
    try {
      const res = await axios.put(`${API_URL}/posts/1`, {
        title: "Updated Post",
        body: "Post updated successfully!",
      });
      setPost(res.data);
    } catch (err) {
      handleAxiosError(err);
    }
  };

  const handleAxiosDelete = async () => {
    setError("");
    try {
      await axios.delete(`${API_URL}/posts/1`);
      setPost(null);
      alert("Post deleted successfully!");
    } catch (err) {
      handleAxiosError(err);
    }
  };

  // Helper for Axios error handling
  const handleAxiosError = (err) => {
    if (err.response) {
      setError(`Server error: ${err.response.status}`);
    } else if (err.request) {
      setError("No response from server. Check network or CORS.");
    } else {
      setError("Error setting up request: " + err.message);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>API Integration Demo</h1>

      {/* Environment Variable Display */}
      <p><b>API URL:</b> {API_URL}</p>

      {/* Fetch API Example */}
      <section style={{ marginBottom: "30px" }}>
        <h2>1. Fetch API (GET Users)</h2>
        {loading && <p>Loading users...</p>}
        {error && <p style={{ color: "red" }}>Error: {error}</p>}

        {!loading && !error && (
          <ul>
            {users.slice(0, 5).map((user) => (
              <li key={user.id}>{user.name}</li>
            ))}
          </ul>
        )}
      </section>

      {/* Axios Example */}
      <section>
        <h2>2. Axios CRUD Operations</h2>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button onClick={handleAxiosGet}>GET Post</button>
          <button onClick={handleAxiosPost}>POST (Create)</button>
          <button onClick={handleAxiosPut}>PUT (Update)</button>
          <button onClick={handleAxiosDelete}>DELETE Post</button>
        </div>

        {post && (
          <div style={{ marginTop: "20px", background: "#f9f9f9", padding: "10px" }}>
            <h3>Post Data</h3>
            <p><b>ID:</b> {post.id}</p>
            <p><b>Title:</b> {post.title}</p>
            <p><b>Body:</b> {post.body}</p>
          </div>
        )}
      </section>

      {/* Notes Section */}
      <section style={{ marginTop: "40px" }}>
        <h2>3. Key Concepts Explained</h2>
        <ul>
          <li><b>Loading States:</b> Controlled using <code>useState</code> and conditional rendering.</li>
          <li><b>Error Handling:</b> Catch blocks and Axios error inspection.</li>
          <li><b>Displaying Data:</b> Use <code>map()</code> to render lists of items.</li>
          <li>
            <b>CORS Issues:</b> Occur when frontend (React) and backend (API) are on different domains.  
            Fix by enabling CORS in the backend or using a proxy (see below).
          </li>
          <li>
            <b>Environment Variables:</b>  
            Create a <code>.env</code> file in your root with:
            <pre>REACT_APP_API_URL=https://jsonplaceholder.typicode.com</pre>
            Access using <code>process.env.REACT_APP_API_URL</code>.
          </li>
          <li>
            <b>Proxy Setup (Development):</b>  
            In your <code>package.json</code>:
            <pre>{`"proxy": "http://localhost:5000"`}</pre>
            Lets you call <code>/api/users</code> instead of <code>http://localhost:5000/api/users</code>.
          </li>
        </ul>
      </section>
    </div>
  );
}


<!-- 

 -->
 <!--  -->

 Error Boundaries
What are Error Boundaries?

Error Boundaries are React components that catch JavaScript errors in the child component tree during rendering, lifecycle methods, and constructors.

They prevent the entire app from crashing and instead show a fallback UI.

Think of it like a safety net — if one part of your app fails, Error Boundary catches it and shows an alternative message or screen.

Why We Need Error Boundaries

To handle unexpected component crashes gracefully.

To show a fallback UI like “Something went wrong” instead of a blank screen.

To prevent one small component’s failure from crashing the whole app.

Creating an Error Boundary Component

Error Boundaries must be class components because they use lifecycle methods like:

static getDerivedStateFromError()

componentDidCatch()

Example: Basic Error Boundary
import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  // This method updates the state when an error occurs
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  // This method logs error details (optional)
  componentDidCatch(error, info) {
    console.error("Error caught by ErrorBoundary:", error, info);
  }

  render() {
    if (this.state.hasError) {
      // Fallback UI
      return <h2>Something went wrong. Please try again later.</h2>;
    }

    // Normal render
    return this.props.children;
  }
}

export default ErrorBoundary;

How to Use ErrorBoundary

Wrap any part of your component tree that might crash:

import ErrorBoundary from "./ErrorBoundary";
import BuggyComponent from "./BuggyComponent";

function App() {
  return (
    <div>
      <h1>Error Boundary Example</h1>
      <ErrorBoundary>
        <BuggyComponent />
      </ErrorBoundary>
    </div>
  );
}

export default App;

Example of a Buggy Component
import React, { useState } from "react";

function BuggyComponent() {
  const [count, setCount] = useState(0);

  if (count === 3) {
    // Simulate a runtime error
    throw new Error("Crashed! Count reached 3.");
  }

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>Increase</button>
    </div>
  );
}

export default BuggyComponent;


When count becomes 3, it throws an error — but the ErrorBoundary catches it and displays a fallback message instead of breaking the entire app.

Lifecycle Methods Used
1. getDerivedStateFromError(error)

Called when an error is thrown inside a child component.

Updates the component’s state to show the fallback UI.

2. componentDidCatch(error, info)

Used to log the error details (e.g., send logs to a server or console).

Fallback UI

The fallback UI can be:

A simple message

A “Try Again” button

A “Report Error” option

Or even a full custom error page

Example:

if (this.state.hasError) {
  return (
    <div style={{ textAlign: "center" }}>
      <h2>Oops! Something went wrong.</h2>
      <button onClick={() => window.location.reload()}>Reload</button>
    </div>
  );
}

Limitations of Error Boundaries

They don’t catch:

Errors in event handlers (onClick, onChange, etc.)

Asynchronous code (like setTimeout, fetch, etc.)

Errors in server-side rendering

You can handle those cases using try...catch blocks.

2. React Portals
What are Portals?
<!-- 
Portals let you render a component’s children into a different part of the DOM — outside the root div of your main React app. -->

Useful for UI elements that need to appear above everything else (like modals, popups, tooltips, etc.)

Think of a portal as a “teleportation device” that renders your component somewhere else in the HTML structure — but still keeps it connected to React.

ReactDOM.createPortal()

Syntax:

ReactDOM.createPortal(child, container)


child → What you want to render (React element)

container → Where in the DOM you want to render it (target node)

Example: Creating a Modal using Portal
Step 1: Add a target DOM node

In your public/index.html, add a div for the modal:

<body>
  <div id="root"></div>
  <div id="modal-root"></div> <!-- Portal target -->
</body>

Step 2: Create a Modal component
import React from "react";
import ReactDOM from "react-dom";

function Modal({ children, onClose }) {
  return ReactDOM.createPortal(
    <div style={styles.overlay}>
      <div style={styles.modal}>
        {children}
        <button onClick={onClose} style={styles.button}>Close</button>
      </div>
    </div>,
    document.getElementById("modal-root")
  );
}

const styles = {
  overlay: {
    position: "fixed",
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex", justifyContent: "center", alignItems: "center",
  },
  modal: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    width: "300px",
    textAlign: "center",
  },
  button: {
    marginTop: "10px",
  },
};

export default Modal;

Step 3: Use the Modal in App
import React, { useState } from "react";
import Modal from "./Modal";

function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div style={{ padding: "20px" }}>
      <h1>React Portal Example</h1>
      <button onClick={() => setShowModal(true)}>Open Modal</button>

      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <h2>Hello from the Portal!</h2>
          <p>This modal is rendered outside the root div.</p>
        </Modal>
      )}
    </div>
  );
}

export default App;