import React, { useState } from 'react';
import PropTypes from 'prop-types';

/**
 * Login component demonstrating:
 * - Conditional rendering
 * - Form handling with controlled components
 * - Event handling
 * - Inline styles
 */
const Login = ({ onLogin }) => {
  // State for form inputs
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    // Simple validation
    if (!formData.username || !formData.password) {
      setError('Please enter both username and password');
      return;
    }

    // Simulate API call
    setIsLoading(true);
    
    // Simulate network delay
    setTimeout(() => {
      // In a real app, you would validate credentials with a server
      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters');
      } else {
        // Call the onLogin callback with user data
        onLogin({
          username: formData.username,
          email: `${formData.username.toLowerCase()}@example.com`,
          role: 'user'
        });
      }
      setIsLoading(false);
    }, 1000);
  };

  // Inline styles
  const loginStyle = {
    maxWidth: '420px',
    width: '100%',
    padding: '32px',
    borderRadius: '24px',
    background: '#ffffff',
    boxShadow: '0 28px 70px rgba(30, 64, 175, 0.18)',
    border: '1px solid rgba(148, 163, 184, 0.16)',
  };

  const headingStyle = {
    textAlign: 'center',
    marginBottom: '24px',
    color: '#1f2937',
  };

  const inputStyle = {
    width: '100%',
    padding: '14px 16px',
    margin: '12px 0',
    border: '1px solid rgba(148, 163, 184, 0.4)',
    borderRadius: '12px',
    fontSize: '15px',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
  };

  const buttonStyle = {
    width: '100%',
    padding: '14px',
    background: 'linear-gradient(135deg, #2563eb, #9333ea)',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '16px',
    cursor: 'pointer',
    marginTop: '16px',
    fontWeight: 600,
    letterSpacing: '0.02em',
    boxShadow: '0 16px 32px rgba(37, 99, 235, 0.32)',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  };

  const buttonDisabledStyle = {
    opacity: 0.7,
    cursor: 'not-allowed',
    boxShadow: 'none',
  };

  const errorStyle = {
    color: '#dc2626',
    margin: '12px 0',
    textAlign: 'center',
    backgroundColor: 'rgba(248, 113, 113, 0.12)',
    padding: '10px 14px',
    borderRadius: '12px',
  };

  return (
    <div style={loginStyle}>
      <div style={headingStyle}>
        <h2 style={{ margin: 0 }}>Welcome back</h2>
        <p style={{ margin: '8px 0 0', color: '#64748b' }}>
          Sign in to continue exploring React fundamentals.
        </p>
      </div>
      
      {error && <div style={errorStyle}>{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            style={inputStyle}
            placeholder="Enter your username"
          />
        </div>
        
        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            style={inputStyle}
            placeholder="Enter your password"
          />
        </div>
        
        <button 
          type="submit" 
          style={{
            ...buttonStyle,
            ...(isLoading ? buttonDisabledStyle : {}),
          }}
          disabled={isLoading}
        >
          {isLoading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      
      <div style={{ marginTop: '24px', textAlign: 'center', color: '#64748b' }}>
        <p style={{ marginBottom: '6px' }}>Demo credentials:</p>
        <p style={{ margin: 0 }}>Username: <strong>demo</strong></p>
        <p style={{ margin: '4px 0 0' }}>Password: <strong>any password with 6+ characters</strong></p>
      </div>
    </div>
  );
};

// PropTypes validation
Login.propTypes = {
  onLogin: PropTypes.func.isRequired,
};

export default Login;
