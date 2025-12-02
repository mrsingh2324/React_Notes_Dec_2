# What is React?

A JavaScript library for building user interfaces (UIs).

Developed by Facebook.

Focuses on building reusable UI components.

Works efficiently using the Virtual DOM to update only changed parts.

## Why React?

- Component-based: Build encapsulated UI blocks that manage their own state.
- Declarative: Describe what UI should look like for a given state.
- Virtual DOM: Faster updates by diffing virtual vs real DOM.
- Reusable code and unidirectional data flow (predictable).

## React vs Vanilla JavaScript

| Feature | React | Vanilla JS |
|---------|-------|------------|
| DOM Manipulation | Virtual DOM (efficient) | Direct DOM (slow for large apps) |
| Reusability | Component-based | Manual functions/classes |
| UI Updates | Declarative | Imperative |
| Structure | Modular | Spaghetti-prone |
| Maintenance | Easier | Harder for large apps |

## SPA (Single Page Application)

- Loads a single HTML file.
- Client-side routing updates content dynamically without page reloads.
- Improves speed and UX.

## React Ecosystem

- React DOM – Web rendering.
- React Native – Mobile apps.
- Redux / Zustand / Recoil – State management.
- React Router – Navigation.
- Vite / CRA / Next.js – Tooling & frameworks.

## Create React App (CRA)

Pre-configured toolchain for React projects.

```bash
npx create-react-app my-app
```

Includes Webpack, Babel, ESLint, etc.

## Vite (Modern Alternative)

- Faster dev server and build times.
- Lightweight compared to CRA.

```bash
npm create vite@latest my-app --template react
```

## Project Structure (Typical)

```
my-app/
 ┣ src/
 ┃ ┣ components/
 ┃ ┣ App.js
 ┃ ┣ index.js
 ┃ ┗ styles/
 ┣ public/
 ┣ package.json
 ┗ README.md
```

# 2. JSX (JavaScript XML)

## What is JSX?

- A syntax extension for JavaScript that allows writing HTML-like code inside JS.
- Compiled by Babel to React.createElement() calls.

## JSX Syntax Rules

- Must have one parent element.
- Use camelCase for attributes/events.
- Wrap JS expressions in {}.
- Return inside parentheses if multi-line.

## Expressions in JSX

```jsx
<h1>Hello, {user.name}</h1>
```

## JSX vs HTML Differences

| HTML | JSX |
|------|-----|
| class | className |
| for | htmlFor |
| onclick | onClick |
| Attributes | camelCase |
| Style | Object: style={{ color: 'red' }} |
| Self-closing | <img /> required |

## Fragments

Used to group children without extra DOM nodes.

```jsx
<>
  <h1>Title</h1>
  <p>Content</p>
</>
```

## Conditional Rendering

```jsx
{isLoggedIn ? <Dashboard /> : <Login />}
```

## Comments in JSX

```jsx
{/* This is a comment */}
```

# 3. Components

## What are Components?

- Reusable building blocks of UI.
- Each component represents a part of the interface.

## Types of Components

### Functional Components (Recommended)

```jsx
function Welcome(props) {
  return <h1>Hello, {props.name}</h1>;
}
```

class Welcome extends React.Component{
  render(){
    return <h1>Hello, {this.props.name}</h1>;
  }
}

### Class Components

```jsx
class Welcome extends React.Component {
  render() {
    return <h1>Hello, {this.props.name}</h1>;
  }
}
```

## Naming Convention

- Always use PascalCase (UserProfile, not userprofile).

## Rendering Components

```jsx
<Welcome name="Satyam" />
```

## Component Composition

Combine components to build complex UI.

```jsx
<App>
  <Header />
  <Content />
  <Footer />
</App>
```

## Children Props

Anything between component tags is passed as props.children.

# 4. Props

## What are Props?

- Inputs to components.
- Passed from parent to child.
- Immutable (read-only).

## Passing & Accessing Props

```jsx
<User name="Satyam" age={25} />

function User(props) {
  return <p>{props.name} - {props.age}</p>;
}
```

## Default Props

```jsx
User.defaultProps = {
  name: "Guest"
};
```

## Props Destructuring

```jsx
function User({ name, age }) {
  return <p>{name} - {age}</p>;
}
```

## Props Validation (PropTypes)

```jsx
import PropTypes from 'prop-types';

User.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number.usRequired
};
```

## children Prop

```jsx
<Card>
  <p>This is inside the card</p>
</Card>
```

# 5. State
What is State?

State is a built-in data storage inside a component that stores dynamic values that can change over time (like input values, toggles, counters).

When state updates → component re-renders.

<!-- State vs Props -->

Feature	              State	                                  Props
Mutability	          Mutable (can change)	                  Immutable (read-only)
Ownership	            Owned & managed inside component	      Passed from parent to child
Purpose	              Stores interactive data	                Sends data/configuration
Trigger Rerender?	    Yes	                                    Yes (if props change)

Example: count in a counter = state, but label="Add" passed to a button = props.

<!-- Class Component State -->

State is stored using this.state and updated using this.setState().

class Counter extends React.Component {
  constructor() {
    super();
    this.state = { count: 0 };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  }

  render() {
    return (
      <div>
        <p>{this.state.count}</p>
        <button onClick={this.increment}>+</button>
      </div>
    );
  }
}


<!-- this.setState() is asynchronous. -->

<!-- Functional Component State (useState Hook) -->

import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </>
  );
}

<!-- State Immutability -->

State must not be modified directly (no mutation).
Instead, always create a new copy.

 <!-- Wrong: -->

state.count = 5;


<!-- Correct: -->

this.setState({ count: 5 }); 


<!-- or for arrays: -->

setList([...list, newItem]);


Reason: React detects changes by comparing new and old state → direct mutation breaks this.

<!-- Updating State Correctly -->

For updates based on previous state, always use a callback updater.

setCount(prev => prev + 1);

In classes:

this.setState(prev => ({ count: prev.count + 1 }));

<!-- State Lifting -->

When two sibling components need to share the same state, we move (lift) the state up to their parent and pass data via props.

Example:

function Parent() {
  const [value, setValue] = useState("");

  return (
    <>
      <Input value={value} setValue={setValue} />
      <Display value={value} />
    </>
  );
}


This avoids duplicated or inconsistent state.

# 6. Events

<!-- Handling Events in React -->

React handles events similarly to JavaScript DOM events, but syntax is JSX-based.
You attach event handlers to elements like:

<button onClick={handleClick}>Click</button>


<!-- Synthetic Events -->

React uses SyntheticEvent, a wrapper around native browser events.

It ensures:
Cross-browser compatibility
Same event interface across browsers
Performance optimization via event pooling (in older React versions)

Example:
function handleClick(e) {
  console.log(e.type); // "click"
}


<!-- Event Naming Conventions -->

React event props must follow camelCase format.

HTML	            React
onclick="fn()"	  onClick={fn}
onsubmit="fn()"	  onSubmit={fn}

<!-- Event Handler Binding (Class Components) -->

In class components, you must bind this so the handler can access component state.

<!-- Binding inside constructor (recommended in older React): -->


constructor() {
  super();
  this.state = { count: 0 };
  this.handleClick = this.handleClick.bind(this);
}

handleClick() {
  this.setState({ count: this.state.count + 1 });
}

<!-- Using arrow function (auto binds this): -->

handleClick = () => {
  this.setState({ count: this.state.count + 1 });
};

<!-- Passing Arguments to Event Handlers -->

<button onClick={() => handleDelete(id)}>Delete</button>

Or in class:

<button onClick={this.handleDelete.bind(this, id)}>Delete</button>

<!-- Preventing Default Behavior -->

Use event.preventDefault() like in regular JS:

function handleSubmit(e) {
  e.preventDefault();
  console.log("Form submitted");
}

<form onSubmit={handleSubmit}>
  <button type="submit">Submit</button>
</form>

<!-- Common Events in React -->
Event	                            Usage
onClick	                          Button or clickable element
onChange	                        Inputs, select, checkbox
onSubmit	                        Forms
onKeyPress	                      Detect key actions
onFocus, onBlur	                  Input field events
onMouseEnter, onMouseLeave	      Hover effects

Example:

<input 
  type="text" 
  onChange={(e) => console.log(e.target.value)} 
/>

<!-- Event Propagation -->

Events bubble up through the DOM tree by default.
Use event.stopPropagation() to prevent this:

function handleChildClick(e) {
  e.stopPropagation();
  console.log("Child clicked");
}# React_Notes_Dec_2
# React_Notes_Dec_2
