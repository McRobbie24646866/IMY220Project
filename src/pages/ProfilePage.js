// frontend/src/pages/ProfilePage.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header.js';
import Profile from '../components/Profile.js';
import EditProfile from '../components/EditProfile.js';
import UserProjectsList from '../components/UserProjectsList.js';
import FriendsList from '../components/FriendsList.js';
import CreateProject from '../components/CreateProject.js';
import '../styles/ProfilePage.css';

const ProfilePage = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [showCreateProject, setShowCreateProject] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [profileUser, setProfileUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        console.log('ProfilePage - userId from URL:', userId);
        
        // Get current user from localStorage
        const storedUser = localStorage.getItem('currentUser');
        console.log('ProfilePage - storedUser:', storedUser);
        
        if (storedUser) {
          const user = JSON.parse(storedUser);
          console.log('ProfilePage - parsed user:', user);
          const response = await fetch(`/api/users/${user.id}`);
          const userData = await response.json();
          console.log('ProfilePage - fetched currentUser:', userData);
          setCurrentUser(userData);
        } else {
          // Fallback: get first user from database
          const response = await fetch('/api/users');
          const users = await response.json();
          if (users.length > 0) {
            console.log('ProfilePage - using fallback user:', users[0]);
            setCurrentUser(users[0]);
          }
        }

        // If userId is provided, fetch that user's profile
        if (userId) {
          console.log('ProfilePage - fetching profile for userId:', userId);
          const profileResponse = await fetch(`/api/users/${userId}`);
          const profileData = await profileResponse.json();
          console.log('ProfilePage - fetched profileUser:', profileData);
          setProfileUser(profileData);
        }
      } catch (error) {
        console.error('Error fetching user:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [userId]);

  if (loading) {
    return <div>Loading...</div>;
  }



  const displayUser = userId ? profileUser : currentUser;
  console.log('ProfilePage - displayUser:', displayUser);
  console.log('ProfilePage - isOwnProfile check - userId:', userId, 'currentUser._id:', currentUser?._id);
  const isOwnProfile = !userId || (currentUser && userId === String(currentUser._id));

  const handleSaveProfile = (updatedUser) => {
    console.log('Saving profile:', updatedUser);
    setCurrentUser(updatedUser);
    if (!userId) {
      setProfileUser(updatedUser);
    }
    setIsEditing(false);
  };

  const handleCreateProject = (projectData) => {
    console.log('Project created:', projectData);
    setShowCreateProject(false);
    // Refresh the page to show the new project
    window.location.reload();
  };

  const handleDeleteAccount = async () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone and will delete all your projects.')) {
      try {
        const userId = currentUser.id || currentUser._id;
        const response = await fetch(`/api/users/${userId}`, {
          method: 'DELETE'
        });
        
        if (response.ok) {
          alert('Account deleted successfully!');
          localStorage.removeItem('currentUser');
          navigate('/');
        } else {
          alert('Failed to delete account');
        }
      } catch (error) {
        alert('Failed to delete account. Please try again.');
      }
    }
  };

  return (
    <div className="profile-page">
      <Header currentUser={currentUser} />
      
      <main className="profile-content">
        <section className="profile-main">
          {isEditing ? (
            <EditProfile 
              user={currentUser}
              onSave={handleSaveProfile}
              onCancel={() => setIsEditing(false)}
            />
          ) : (
            <>
              <Profile user={displayUser} isOwnProfile={isOwnProfile} />
              {(isOwnProfile || !userId) && currentUser && (
                <div className="profile-actions">
                  <button onClick={() => setIsEditing(true)}>Edit Profile</button>
                  <button onClick={handleDeleteAccount} style={{ backgroundColor: '#dc3545', marginLeft: '10px' }}>Delete Account</button>
                </div>
              )}
            </>
          )}
          
          {showCreateProject && (
            <CreateProject 
              onSubmit={handleCreateProject}
              onCancel={() => setShowCreateProject(false)}
            />
          )}
          
          <UserProjectsList 
            projects={null} 
            userRole={isOwnProfile ? 'owner' : 'contributor'} 
            navigate={navigate} 
            userId={displayUser?._id}
            onCreateProject={isOwnProfile ? () => setShowCreateProject(true) : null}
          />
        </section>
        
        <aside className="profile-sidebar">
          <FriendsList listType="friends" isOwnProfile={isOwnProfile} />
        </aside>
      </main>
    </div>
  );
};

export default ProfilePage;