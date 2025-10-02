// frontend/src/pages/SplashPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginForm from '../components/LoginForm.js';
import SignupForm from '../components/SignupForm.js';

import mergePointLogo from '../assets/images/mergePointLogo.png';
import '../styles/SplashPage.css';

const SplashPage = () => {
  const [showLogin, setShowLogin] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (formData) => {
    console.log('Login attempt handled by parent:', formData);
  };

  const handleSignup = (result) => {
    console.log('Signup successful:', result);
    localStorage.setItem('currentUser', JSON.stringify(result.user));
    navigate('/home');
  };

  return (
    <main className="splash-page">
      <header className="splash-header">
        <img src={mergePointLogo} alt="MergePoint Logo" className="logo" />
        <p>Connect, Collaborate, Create</p>
      </header>
      
      <section className="auth-section">
        <nav className="auth-toggle">
          <h2>JOIN THE</h2>
          <h2>DISCUSSION</h2>
          <p>{showLogin ? 'LOGIN' : 'REGISTER NOW'}</p>
        </nav>
        
        {showLogin ? (
          <LoginForm onSubmit={handleLogin} />
        ) : (
          <SignupForm onSubmit={handleSignup} />
        )}
        
        <div className="auth-footer">
          <p>{showLogin ? "Don't have an account?" : "already have an account?"}</p>
          <button 
            onClick={() => setShowLogin(!showLogin)}
          >
            {showLogin ? 'Sign Up' : 'Login'}
          </button>
        </div>
      </section>
    </main>
  );
};

export default SplashPage;