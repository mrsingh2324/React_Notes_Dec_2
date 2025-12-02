import React from 'react';

/**
 * Footer component demonstrating:
 * - Simple functional component
 * - JSX fragments
 * - Inline styles
 */
const Footer = () => {
  // Inline styles
  const footerStyle = {
    background: 'linear-gradient(135deg, rgba(29, 78, 216, 0.95), rgba(99, 102, 241, 0.95))',
    color: 'white',
    padding: '2rem clamp(16px, 4vw, 48px)',
    textAlign: 'center',
    boxShadow: '0 -12px 24px rgba(30, 64, 175, 0.25)',
    marginTop: 'auto',
  };

  const linkStyle = {
    color: '#61dafb',
    textDecoration: 'none',
    margin: '0 10px',
  };

  return (
    // Using React Fragment to group multiple elements
    <>
      <footer style={footerStyle}>
        <div style={{ fontSize: '1.05rem', fontWeight: 600 }}>
          © {new Date().getFullYear()} React Mini Dashboard
        </div>
        <div style={{ marginTop: '12px', color: 'rgba(255,255,255,0.75)' }}>
          Built with React and Vite. Explore the docs to keep learning:
        </div>
        <div style={{ marginTop: '16px' }}>
          <a 
            href="https://react.dev/learn" 
            target="_blank" 
            rel="noopener noreferrer"
            style={linkStyle}
          >
            React Docs
          </a>
          <a 
            href="https://vitejs.dev/guide/" 
            target="_blank" 
            rel="noopener noreferrer"
            style={linkStyle}
          >
            Vite Guide
          </a>
        </div>
      </footer>
    </>
  );
};

export default Footer;
