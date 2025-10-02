// frontend/src/components/Profile.js
import React from 'react';

const Profile = ({ user, isOwnProfile = false }) => {
  if (!user) {
    return <div>Loading...</div>;
  }

  const displayUser = user;

  return (
    <section className="profile-card">
      <header className="profile-header">
        <div className="profile-image">
          <img src={displayUser.avatar || '/assets/images/default-avatar.png'} alt={`${displayUser.username}'s profile`} />
        </div>
        <div className="profile-details">
          <h1>{displayUser.username}</h1>
          <p className="profile-bio">{displayUser.bio}</p>
          <div className="profile-meta">
            <span>📍 {displayUser.location}</span>
            <span>🌐 <a href={displayUser.website} target="_blank" rel="noopener noreferrer">Website</a></span>
            <span>📅 Joined {displayUser.joinDate}</span>
          </div>
        </div>
      </header>
      
      <main className="profile-stats">
        <div className="stat">
          <span className="stat-number">{displayUser.projectCount}</span>
          <span className="stat-label">Projects</span>
        </div>
        <div className="stat">
          <span className="stat-number">{displayUser.followerCount}</span>
          <span className="stat-label">Followers</span>
        </div>
        <div className="stat">
          <span className="stat-number">{displayUser.followingCount}</span>
          <span className="stat-label">Following</span>
        </div>
      </main>
    </section>
  );
};

export default Profile;