import { useState } from 'react';
import './App.css';

// Import components
import Header from './components/Header';
import UserCard from './components/UserCard';
import Counter from './components/Counter';
import Login from './components/Login';
import Footer from './components/Footer';

/**
 * Main App component demonstrating:
 * - State management with useState
 * - Conditional rendering
 * - Lifting state up
 * - Component composition
 */
function App() {
  // State for user authentication
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [title, setTitle] = useState("login");
    
  
  
  // Handle user login
  const handleLogin = (userData) => {
    setCurrentUser({
      name: userData.username,
      email: userData.email,
      role: userData.role,
      avatar: `https://ui-avatars.com/api/?name=${userData.username}&background=random`
    });
    setIsLoggedIn(true);
  };

  // Handle user logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  return (
    <div className="app-shell">
      {/* Header component with title */}
      <Header title="React Mini Dashboard" />
      
      {/* Main content area */}
      <main className="dashboard-content">
        {isLoggedIn ? (
          // Show dashboard when logged in
          <>
            <div className="dashboard-toolbar">
              <div>
                <h2>Welcome back, {currentUser.name}!</h2>
                <p>Explore React fundamentals while keeping track of your progress.</p>
              </div>
              <button className="logout-button" onClick={handleLogout}>
                Logout
              </button>
            </div>

            {/* Card grid demonstrating props and composition */}
            <section className="card-grid card-grid--two">
              <UserCard 
                name={currentUser.name} 
                email={currentUser.email} 
                role={currentUser.role}
                avatar={currentUser.avatar}
              >
                <div style={{ marginTop: '18px', color: '#475569', fontSize: '0.95rem' }}>
                  {/* Demonstrating children props */}
                  <em>Tip:</em> Children props let you insert custom content inside reusable components.
                </div>
              </UserCard>

              <div>
                <h3 className="section-title">Interactive Counter</h3>
                <Counter initialCount={0} step={1} />
              </div>
            </section>

            <section>
              <h3 className="section-title">Experiment with different props</h3>
              <div className="card-grid card-grid--two">
                <div>
                  <Counter initialCount={10} step={5} />
                </div>
                <div>
                  <Counter initialCount={3} step={2} />
                </div>
              </div>
            </section>
          </>
        ) : (
          // Show login form when not logged in
          <div className="login-wrapper">
            <Login onLogin={handleLogin} />
          </div>
        )}
      </main>
      
      {/* Footer component */}
      <Footer />
    </div>
  );
}

export default App;
