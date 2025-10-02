// frontend/src/pages/HomePage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header.js';
import Feed from '../components/Feed.js';
import FilesList from '../components/FilesList.js';
import FriendsList from '../components/FriendsList.js';
import SearchInput from '../components/SearchInput.js';
import mergePointLogo from '../assets/images/mergePointLogo.png';
import '../styles/HomePage.css';

const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [feedType, setFeedType] = useState('global');
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
  }, []);

  const handleSearch = (term) => {
    setSearchTerm(term);
    console.log('Searching for:', term);
    //remember to add search func next practical!!!!
  };

  const handleSignout = () => {
    navigate('/');
  };

  const handleSetFeedType = (type) => {
    setFeedType(type);
  };

  return (
    <div className="home-page">
      <Header currentUser={currentUser} logo={mergePointLogo} onSearch={handleSearch} onSignout={handleSignout} />

      <main className="home-content">
        <section className="recent-files-section">
          <FilesList />
        </section>

        <section className="friends-section">
          <FriendsList />
        </section>

        <section className="projects-section">
          <div className="feed-toggle">
            <button
              onClick={() => handleSetFeedType('local')}
              className={feedType === 'local' ? 'active' : ''}
            >
              Local Feed
            </button>
            <button
              onClick={() => handleSetFeedType('global')}
              className={feedType === 'global' ? 'active' : ''}
            >
              Global Feed
            </button>
          </div>
          <Feed feedType={feedType} searchTerm={searchTerm} />
        </section>
      </main>
    </div>
  );
};

export default HomePage;