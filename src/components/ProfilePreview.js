// frontend/src/components/ProfilePreview.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import aurafarming from '../assets/images/aurafarming.jpg';

const ProfilePreview = ({ user, showFollowButton = false }) => {
  const navigate = useNavigate();
  
  if (!user) {
    return <div>Loading...</div>;
  }
  
  const displayUser = user;

  const handleProfileClick = () => {
    navigate(`/profile/${user._id}`);
  };

  return (
    <article className="profile-preview" onClick={handleProfileClick} style={{ cursor: 'pointer' }}>
      <div className="profile-avatar">
        <img src={user.avatar || '/assets/images/default-avatar.png'} alt={`${user.username}'s avatar`} />
      </div>
      <div className="profile-info">
        <h4>{user.username}</h4>
        <p className="profile-bio">{user.bio}</p>
        <div className="profile-stats">
          <span>Projects: {user.projectCount || 0}</span>
          <span>Followers: {user.followerCount || 0}</span>
        </div>
      </div>
      {showFollowButton && (
        <div className="profile-actions">
          <button className="follow-btn">Follow</button>
        </div>
      )}
    </article>
  );
};

export default ProfilePreview;