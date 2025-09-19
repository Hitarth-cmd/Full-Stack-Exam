import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="container">
      <h1>MERN Authentication Portal</h1>
      <p style={{ textAlign: 'center', marginBottom: '30px' }}>
        A simple authentication system with MongoDB, Express, React & Node.js
      </p>

      {isAuthenticated ? (
        <div style={{ textAlign: 'center' }}>
          <h2>Welcome back, {user?.firstName}!</h2>
          <Link to="/dashboard">
            <button>Go to Dashboard</button>
          </Link>
        </div>
      ) : (
        <div style={{ textAlign: 'center' }}>
          <p>Please sign in or create an account to continue.</p>
          <div style={{ marginTop: '20px' }}>
            <Link to="/login" style={{ marginRight: '10px' }}>
              <button>Sign In</button>
            </Link>
            <Link to="/register">
              <button>Create Account</button>
            </Link>
          </div>
        </div>
      )}

      <div style={{ marginTop: '40px', padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
        <h3>Features:</h3>
        <ul style={{ textAlign: 'left', marginTop: '15px' }}>
          <li>User Registration with validation</li>
          <li>Secure login with JWT tokens</li>
          <li>Password encryption with bcrypt</li>
          <li>Protected routes and dashboard</li>
          <li>MongoDB database integration</li>
        </ul>
      </div>
    </div>
  );
};

export default Home;