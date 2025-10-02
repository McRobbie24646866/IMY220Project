// frontend/src/components/UserProjectsList.js
import React, { useState, useEffect } from 'react';
import ProjectPreview from './ProjectPreview.js';
import '../styles/UserProjectsList.css';

const UserProjectsList = ({ projects, userRole = 'owner', navigate, userId, onCreateProject }) => {
  const [userProjects, setUserProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      if (!projects && userId) {
        try {
          const response = await fetch(`/api/users/${userId}/projects`);
          const projectData = await response.json();
          setUserProjects(projectData);
        } catch (error) {
          console.error('Error fetching projects:', error);
        }
      }
      setLoading(false);
    };

    fetchProjects();
  }, [projects, userId]);

  if (loading) {
    return <div>Loading projects...</div>;
  }

  const displayProjects = projects || userProjects;

  const handleProjectClick = (projectId) => {
    if (navigate) {
      navigate(`/projects/${projectId}`);
    }
  };

  return (
    <section className="user-projects-list">
      <header>
        <h3>{userRole === 'owner' ? 'My Projects' : 'Contributing To'}</h3>
        {userRole === 'owner' && onCreateProject && (
          <button 
            className="create-project-btn"
            onClick={onCreateProject}
          >
            + Create Project
          </button>
        )}
      </header>
      <main>
        <div className="projects-grid">
          {displayProjects.map(project => (
            <div key={project._id} className="project-item" onClick={() => handleProjectClick(project._id)}>
              <ProjectPreview project={project} />
            </div>
          ))}
        </div>
      </main>
    </section>
  );
};

export default UserProjectsList;