/**
 * React Concepts Showcase
 *
 * This file collects concise examples covering the topics from Readme.md:
 * - Why React? Component-based, declarative UI using a single SPA root.
 * - JSX syntax rules, fragments, expressions, style objects, and comments.
 * - Components (functional and class), composition, and children props.
 * - Props with destructuring, defaultProps, PropTypes, and children usage.
 * - State management with useState, immutability, and class setState.
 * - Event handling with synthetic events, preventDefault, and argument passing.
 */

import React, { useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { createRoot } from 'react-dom/client';

/**
 * Single Page Application entry point: given one HTML shell, React hydrates the entire UI.
 * The Virtual DOM tracks changes so only the necessary parts of the real DOM update.
 */
export function mountReactConceptsDemo(rootElement = document.getElementById('root')) {
  if (!rootElement) {
    throw new Error('mountReactConceptsDemo expects an existing DOM node (e.g. <div id="root" />).');
  }

  const root = createRoot(rootElement);
  root.render(<App />);
}

const demoUsers = [
  { id: 1, name: 'Satyam', age: 25, hobbies: ['coding', 'music'] },
  { id: 2, name: 'Aisha', age: 29, hobbies: ['design', 'travel'] },
  { id: 3, name: 'Luis', age: 31, hobbies: ['gaming', 'photography'] },
];

const ecosystem = {
  rendering: ['React DOM (web)', 'React Native (mobile)'],
  state: ['Redux', 'Zustand', 'Recoil'],
  routing: ['React Router'],
  tooling: ['Vite', 'Create React App', 'Next.js'],
};

export function App() {
  const [activeUser, setActiveUser] = useState(demoUsers[0]);
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const tips = useMemo(
    () => [
      'Components are reusable building blocks.',
      'Props are read-only data from parent to child.',
      'State lives inside components and drives re-renders.',
    ],
    [],
  );

  return (
    <>
      <Header />
      <CompositionShowcase>
        <JSXPlayground user={activeUser} isLoggedIn={isLoggedIn} />
        <PropsShowcase user={activeUser} onUserSelect={setActiveUser}>
          {tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </PropsShowcase>
        <StateShowcase />
        <EventShowcase
          isLoggedIn={isLoggedIn}
          onToggleLogin={() => setIsLoggedIn((prev) => !prev)}
        />
      </CompositionShowcase>
    </>
  );
}

function Header() {
  return (
    <>
      <header className="app-header">
        <h1>React Concept Tour</h1>
        <p>
          React is a JavaScript library from Facebook that encourages building declarative, component-based
          Single Page Applications.
        </p>
      </header>
      <EcosystemList />
    </>
  );
}

function EcosystemList() {
  return (
    <section className="card">
      <h2>React Ecosystem</h2>
      <ul>
        <li>
          <strong>Rendering:</strong> {ecosystem.rendering.join(', ')}
        </li>
        <li>
          <strong>State Management:</strong> {ecosystem.state.join(', ')}
        </li>
        <li>
          <strong>Routing:</strong> {ecosystem.routing.join(', ')}
        </li>
        <li>
          <strong>Tooling:</strong> {ecosystem.tooling.join(', ')}
        </li>
      </ul>
      <p>
        These tools pair with React to help build fast, maintainable SPAs with predictable, unidirectional data flows.
      </p>
    </section>
  );
}

function CompositionShowcase({ children }) {
  return <main className="app-main">{children}</main>;
}

CompositionShowcase.propTypes = {
  children: PropTypes.node,
};

function JSXPlayground({ user, isLoggedIn }) {
  const greetingColor = isLoggedIn ? '#22c55e' : '#ef4444';

  return (
    <Card title="JSX Essentials">
      <p>
        JSX lets us write HTML-like markup directly inside JavaScript. The syntax is declarative and compiles to
        <code>React.createElement</code> calls.
      </p>
      <h3 style={{ color: greetingColor }}>
        {isLoggedIn ? `Welcome back, ${user.name}!` : 'Please log in to continue.'}
      </h3>
      {/* Comments in JSX use curly braces */}
      <label className="input-label" htmlFor="framework">
        Favorite Framework
      </label>
      <input
        id="framework"
        className="text-input"
        defaultValue="React"
        placeholder="Enter your framework"
      />
      <p>
        Attributes use camelCase (<code>className</code>, <code>htmlFor</code>, <code>onClick</code>) and styles are objects.
      </p>
      <ul>
        {user.hobbies.map((hobby) => (
          <li key={hobby}>{hobby.toUpperCase()}</li>
        ))}
      </ul>
    </Card>
  );
}

JSXPlayground.propTypes = {
  user: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    age: PropTypes.number.isRequired,
    hobbies: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
  isLoggedIn: PropTypes.bool,
};

JSXPlayground.defaultProps = {
  isLoggedIn: false,
};

function PropsShowcase({ user, onUserSelect, children }) {
  return (
    <Card title="Props (Component Inputs)">
      <p>
        Props are immutable inputs passed from parent to child components. Destructure them for terse access and use
        <code>PropTypes</code> or TypeScript for validation.
      </p>
      <div className="user-grid">
        {demoUsers.map((candidate) => (
          <UserCard
            key={candidate.id}
            {...candidate}
            isActive={candidate.id === user.id}
            onSelect={() => onUserSelect(candidate)}
          >
            <p>Extra child content travels via the <code>props.children</code> channel.</p>
          </UserCard>
        ))}
      </div>
      <aside className="tips">
        <h4>Quick Tips</h4>
        <ul>{children}</ul>
      </aside>
    </Card>
  );
}

PropsShowcase.propTypes = {
  user: JSXPlayground.propTypes.user,
  onUserSelect: PropTypes.func.isRequired,
  children: PropTypes.node,
};

PropsShowcase.defaultProps = {
  children: null,
};

function UserCard({ name, age, hobbies, isActive, onSelect, children }) {
  return (
    <article
      className={`user-card ${isActive ? 'user-card--active' : ''}`}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyPress={(event) => {
        if (event.key === 'Enter') onSelect();
      }}
    >
      <h4>{name}</h4>
      <p>
        Age: <strong>{age}</strong>
      </p>
      <p>Hobbies: {hobbies.join(', ') || 'N/A'}</p>
      {children}
    </article>
  );
}

UserCard.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number,
  hobbies: PropTypes.arrayOf(PropTypes.string),
  isActive: PropTypes.bool,
  onSelect: PropTypes.func,
  children: PropTypes.node,
};

UserCard.defaultProps = {
  age: 0,
  hobbies: [],
  isActive: false,
  onSelect: () => {},
  children: null,
};

function StateShowcase() {
  return (
    <Card title="State (Component-owned data)">
      <p>
        State belongs to a component. Updating it triggers a re-render. Never mutate state directly—always replace with
        a new value.
      </p>
      <div className="state-grid">
        <FunctionalCounter />
        <LegacyCounter start={5} />
      </div>
    </Card>
  );
}

function FunctionalCounter() {
  const [count, setCount] = useState(0);
  const [notes, setNotes] = useState([]);

  function addNote() {
    setNotes((prevNotes) => [...prevNotes, `Immutable note #${prevNotes.length + 1}`]);
  }

  return (
    <section className="counter">
      <h3>Functional Counter (useState)</h3>
      <p>Count: {count}</p>
      <div className="button-row">
        <button type="button" onClick={() => setCount((prev) => prev + 1)}>
          Increment
        </button>
        <button type="button" onClick={() => setCount((prev) => prev - 1)}>
          Decrement
        </button>
        <button type="button" onClick={() => setCount(0)}>
          Reset
        </button>
        <button type="button" onClick={addNote}>
          Add immutable note
        </button>
      </div>
      <ul>
        {notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </section>
  );
}

class LegacyCounter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: props.start };
    this.handleIncrement = this.handleIncrement.bind(this);
  }

  handleIncrement() {
    this.setState((prevState) => ({ count: prevState.count + 1 }));
  }

  render() {
    const { count } = this.state;
    return (
      <section className="counter">
        <h3>Class Counter (setState)</h3>
        <p>Count: {count}</p>
        <button type="button" onClick={this.handleIncrement}>
          Increment
        </button>
      </section>
    );
  }
}

LegacyCounter.propTypes = {
  start: PropTypes.number,
};

LegacyCounter.defaultProps = {
  start: 0,
};

function EventShowcase({ isLoggedIn, onToggleLogin }) {
  const [formState, setFormState] = useState({ email: '', password: '' });

  function handleChange(event) {
    // Synthetic events wrap native browser events, giving consistent behavior cross-browser.
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    alert(`Pretend submit for ${formState.email}`);
  }

  function handleDelete(id) {
    alert(`Deleting item ${id}`);
  }

  return (
    <Card title="Events & Synthetic Event System">
      <p>
        Event handlers use camelCase and receive SyntheticEvent objects. Use <code>preventDefault()</code> for form
        submissions and closures to pass arguments.
      </p>
      <button type="button" onClick={onToggleLogin}>
        {isLoggedIn ? 'Log out' : 'Log in'}
      </button>
      <button type="button" onClick={() => handleDelete(42)}>
        Delete item 42 (passing arguments)
      </button>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={formState.email}
          onChange={handleChange}
          required
        />
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          value={formState.password}
          onChange={handleChange}
          required
        />
        <div className="form-actions">
          <button type="submit">Submit</button>
          <button type="button" onClick={() => setFormState({ email: '', password: '' })}>
            Reset
          </button>
        </div>
      </form>
    </Card>
  );
}

EventShowcase.propTypes = {
  isLoggedIn: PropTypes.bool.isRequired,
  onToggleLogin: PropTypes.func.isRequired,
};

function Card({ title, children }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

Card.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node,
};

Card.defaultProps = {
  children: null,
};

export default App;



// React.memo()

// React.memo is a Higher-Order Component that prevents a functional component from re-rendering unless its props change.

// const Button = React.memo(({ label }) => {
//   console.log("Rendered");
//   return <button>{label}</button>;
// });


// Useful when: A component receives the same props frequently.

// 2. useMemo & useCallback
// Hook	Purpose
// useMemo	Memoizes expensive calculations so they aren’t recomputed every render
// useCallback	Memoizes functions so they don’t get recreated every render
// useMemo example:
// const calc = useMemo(() => expensiveFunction(value), [value]);

// useCallback example:
// const handleClick = useCallback(() => {
//   console.log("Clicked");
// }, []);

// 3. Code Splitting (React.lazy + Suspense)

// Used to load parts of the app only when needed, reducing bundle size.

// const About = React.lazy(() => import('./About'));

// <Suspense fallback={<p>Loading...</p>}>
//   <About />
// </Suspense>

// 4. Avoiding Unnecessary Re-renders

// Ways to prevent extra rendering:

// Use React.memo()

// Use useMemo() and useCallback()

// Avoid updating state unnecessarily

// Store constant objects outside components

// Example anti-pattern:

// // Bad: New object on every render
// <Component style={{ color: "red" }} />

// 5. Virtual DOM Optimization

// React updates the DOM efficiently by comparing:

// Old Virtual DOM

// New Virtual DOM

// Only changed nodes are updated (diffing + reconciliation).
// This avoids repainting the full DOM.

// 6. Key Prop Optimization

// Keys help React identify list items and prevent re-rendering unused nodes.

// Bad:

// items.map((item, index) => <li key={index}>{item}</li>)


// Good:

// items.map(item => <li key={item.id}>{item.name}</li>)


// Using index as key may cause wrong updates when items move.

// 7. Debouncing & Throttling

// Used for performance optimization in events like search, scroll, and resize.

// Debouncing

// Executes the function only after the user stops triggering the event.

// Example: search bar → wait 300ms after user stops typing.

// function debounce(fn, delay) {
//   let timeout;
//   return (...args) => {
//     clearTimeout(timeout);
//     timeout = setTimeout(() => fn(...args), delay);
//   };
// }

// Throttling

// Executes the function at fixed intervals, no matter how many times event fires.

// Example: scroll handler → run every 200ms.

// function throttle(fn, limit) {
//   let flag = true;
//   return (...args) => {
//     if (!flag) return;
//     fn(...args);
//     flag = false;
//     setTimeout(() => (flag = true), limit);
//   };
// }