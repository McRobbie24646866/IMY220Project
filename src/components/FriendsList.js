// frontend/src/components/FriendsList.js
import React, { useState, useEffect } from 'react';
import ProfilePreview from './ProfilePreview.js';
import '../styles/FriendsList.css';

const FriendsList = ({ friends, listType = 'friends', isOwnProfile = false }) => {
  const [userFriends, setUserFriends] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleRemoveFriend = async (friendId) => {
    if (window.confirm('Are you sure you want to remove this friend?')) {
      try {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        const response = await fetch(`/api/users/${currentUser.id}/friends/${friendId}`, {
          method: 'DELETE'
        });
        
        if (response.ok) {
          setUserFriends(prev => prev.filter(friend => friend._id !== friendId));
        }
      } catch (error) {
        console.error('Error removing friend:', error);
      }
    }
  };

  useEffect(() => {
    const fetchFriends = async () => {
      try {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (currentUser) {
          const response = await fetch(`/api/users/${currentUser.id}/friends`);
          const friendsData = await response.json();
          setUserFriends(friendsData);
        }
      } catch (error) {
        console.error('Error fetching friends:', error);
      } finally {
        setLoading(false);
      }
    };

    if (!friends) {
      fetchFriends();
    } else {
      setUserFriends(friends);
      setLoading(false);
    }
  }, [friends]);

  if (loading) {
    return <div>Loading...</div>;
  }

  const displayFriends = userFriends;

  return (
    <aside className="friends-list">
      <header>
        <h3>{listType === 'followers' ? 'Followers' : listType === 'following' ? 'Following' : 'Friends'}</h3>
        {isOwnProfile && (
          <button 
            className="add-friends-btn"
            onClick={() => window.location.href = '/add-friends'}
          >
            Add Friends
          </button>
        )}
      </header>
      <main>
        <div className="friends-grid">
          {displayFriends.map(friend => (
            <div key={friend._id} className="friend-item">
              <ProfilePreview user={friend} showFollowButton={listType !== 'friends'} />
              {isOwnProfile && listType === 'friends' && (
                <button 
                  onClick={() => handleRemoveFriend(friend._id)}
                  className="remove-friend-btn"
                >
                  Remove Friend
                </button>
              )}
            </div>
          ))}
        </div>
      </main>
    </aside>
  );
};

export default FriendsList;