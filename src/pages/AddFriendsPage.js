import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header.js';
import '../styles/AddFriendsPage.css';

const AddFriendsPage = () => {
  const [allUsers, setAllUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [userFriends, setUserFriends] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const storedUser = JSON.parse(localStorage.getItem('currentUser'));
        setCurrentUser(storedUser);

        const [usersResponse, friendsResponse] = await Promise.all([
          fetch('/api/users'),
          fetch(`/api/users/${storedUser.id}/friends`)
        ]);

        const users = await usersResponse.json();
        const friends = await friendsResponse.json();

        const friendIds = friends.map(friend => friend._id);
        const availableUsers = users.filter(user => 
          user._id !== storedUser.id && !friendIds.includes(user._id)
        );

        setAllUsers(availableUsers);
        setFilteredUsers(availableUsers);
        setUserFriends(friendIds);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const filtered = allUsers.filter(user =>
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(filtered);
  }, [searchTerm, allUsers]);

  const handleAddFriend = async (friendId) => {
    try {
      const response = await fetch(`/api/users/${currentUser.id}/friends/${friendId}`, {
        method: 'POST'
      });

      if (response.ok) {
        setFilteredUsers(prev => prev.filter(user => user._id !== friendId));
        setAllUsers(prev => prev.filter(user => user._id !== friendId));
      }
    } catch (error) {
      console.error('Error adding friend:', error);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="add-friends-page">
      <Header currentUser={currentUser} />
      
      <main className="add-friends-content">
        <header className="page-header">
          <button onClick={() => navigate(-1)} className="back-btn">← Back</button>
          <h1>Add Friends</h1>
        </header>

        <div className="search-section">
          <input
            type="text"
            placeholder="Search users by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="users-grid">
          {filteredUsers.map(user => (
            <div key={user._id} className="user-card">
              <img 
                src={user.avatar || '/assets/images/default-avatar.png'} 
                alt={user.username}
                className="user-avatar"
              />
              <div className="user-info">
                <h3>{user.username}</h3>
                <p>{user.email}</p>
                {user.bio && <p className="user-bio">{user.bio}</p>}
              </div>
              <button 
                onClick={() => handleAddFriend(user._id)}
                className="add-friend-btn"
              >
                Add Friend
              </button>
            </div>
          ))}
        </div>

        {filteredUsers.length === 0 && (
          <div className="no-results">
            {searchTerm ? 'No users found matching your search.' : 'No new users to add as friends.'}
          </div>
        )}
      </main>
    </div>
  );
};

export default AddFriendsPage;