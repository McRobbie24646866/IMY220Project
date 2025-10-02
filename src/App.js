// frontend/src/App.js
//Dylan McRobbie u24646866 46
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SplashPage from './pages/SplashPage.js';
import HomePage from './pages/HomePage.js';
import ProfilePage from './pages/ProfilePage.js';
import ProjectPage from './pages/ProjectPage.js';
import AddFriendsPage from './pages/AddFriendsPage.js';
import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<SplashPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/profile/:userId?" element={<ProfilePage />} />
          <Route path="/projects/:projectId" element={<ProjectPage />} />
          <Route path="/add-friends" element={<AddFriendsPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;