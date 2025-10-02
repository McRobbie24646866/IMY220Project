// frontend/src/components/Header.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SearchInput from './SearchInput.js';

const Header = ({ currentUser, logo, onSearch, onSignout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (onSignout) {
      onSignout();
    }
    navigate('/');
  };

  const handleProfileClick = () => {
    navigate('/profile');
  };



  return (
    <header className="main-header">
      <nav className="main-nav">
        <div className="nav-brand">
          {logo && <img src={logo} alt="MergePoint Logo" className="logo" />}
        </div>
        
        <div className="nav-links">
          <Link to="/home" className="nav-home">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
            </svg>
          </Link>
        </div>
        
        <div className="search-section">
          <SearchInput onSearch={onSearch} placeholder="Search..." />
        </div>
        
        <div className="nav-user">
          <button className="menu-button" onClick={handleLogout}>
            Sign Out
          </button>
          <button className="user-button" onClick={handleProfileClick}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;