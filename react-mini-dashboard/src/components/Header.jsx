import React from 'react';
import PropTypes from 'prop-types';

/**
 * Header component demonstrating:
 * - Fragments (<>...</>)
 * - JSX syntax
 * - Inline styles
 * - Props and PropTypes
 */
const Header = ({ title }) => {
  // Inline styles object
  const headerStyle = {
    background: 'linear-gradient(135deg, #1d4ed8, #9333ea)',
    color: 'white',
    padding: '1.5rem',
    textAlign: 'center',
    boxShadow: '0 8px 24px rgba(29, 78, 216, 0.25)',
    borderBottomLeftRadius: '32px',
    borderBottomRightRadius: '32px',
  };

  return (
    // Using React Fragment to group multiple elements
    <>
      <header style={headerStyle}>
        <h1 style={{ margin: 0 }}>{title}</h1>
        <p style={{ marginTop: '0.75rem', opacity: 0.9 }}>
          Learn core React concepts through an interactive, friendly dashboard.
        </p>
      </header>
    </>
  );
};

// PropTypes validation
Header.propTypes = {
  title: PropTypes.string.isRequired,
};

// Default props
Header.defaultProps = {
  title: 'React Mini Dashboard',
};

export default Header;
