import React, { useState } from 'react';
import PropTypes from 'prop-types';

/**
 * Counter component demonstrating:
 * - Functional component with hooks
 * - useState hook for state management
 * - Event handling
 * - Inline styles
 */

const Counter = ({ initialCount = 0, step = 1 }) => {
  // Using useState hook to manage state
  // let count = 1;
  const [count, setCount] = useState(initialCount);

  // Event handler for increment
  const increment = () => {
    setCount(prevCount => prevCount + step);
    console.log(count);
    // count++;
  };

  // Event handler for decrement
  const decrement = () => {
    setCount(count - step);
    console.log(count);
    // count--;
  };

  // Event handler for reset
  const reset = () => {
    setCount(initialCount);
  };

  // Inline styles
  const counterStyle = {
    textAlign: 'center',
    margin: '24px auto',
    padding: '24px',
    borderRadius: '18px',
    maxWidth: '360px',
    background: '#ffffff',
    boxShadow: '0 18px 36px rgba(37, 99, 235, 0.15)',
    border: '1px solid rgba(148, 163, 184, 0.2)',
  };

  const buttonStyle = {
    padding: '10px 18px',
    margin: '0 6px',
    cursor: 'pointer',
    background: 'linear-gradient(135deg, #2563eb, #9333ea)',
    color: 'white',
    border: 'none',
    borderRadius: '999px',
    fontSize: '16px',
    fontWeight: 600,
    letterSpacing: '0.02em',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease',
  };

  const countStyle = {
    fontSize: '2.5rem',
    fontWeight: 700,
    margin: '12px 0 20px',
    color: '#1d2541',
  };

  return (
    <div style={counterStyle}>
      <h3>Counter</h3>
      <div style={countStyle}>{count}</div>
      <div>
        <button
          style={{
            ...buttonStyle,
            background: 'linear-gradient(135deg, #10b981, #22d3ee)',
            boxShadow: '0 10px 20px rgba(16, 185, 129, 0.25)',
          }}
          onClick={increment}
        >
          +{step}
        </button>
        <button
          style={{
            ...buttonStyle,
            background: 'linear-gradient(135deg, #ef4444, #f97316)',
            boxShadow: '0 10px 20px rgba(239, 68, 68, 0.25)',
            opacity: count <= 0 ? 0.55 : 1,
            cursor: count <= 0 ? 'not-allowed' : 'pointer',
          }}
          onClick={decrement}
          disabled={count <= 0}
        >
          -{step}
        </button>
        <button
          style={{
            ...buttonStyle,
            background: 'linear-gradient(135deg, #6366f1, #a855f7)',
            boxShadow: '0 10px 20px rgba(99, 102, 241, 0.25)',
          }}
          onClick={reset}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

// PropTypes validation
Counter.propTypes = {
  initialCount: PropTypes.number,
  step: PropTypes.number,
};

export default Counter;
