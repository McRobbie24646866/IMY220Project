// frontend/src/pages/ProjectPage.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header.js';
import Project from '../components/Project.js';
import FilesList from '../components/FilesList.js';
import Messages from '../components/Messages.js';
import EditProject from '../components/EditProject.js';
import '../styles/ProjectsPage.css';

const ProjectPage = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(true);

  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
  }, []);

  useEffect(() => {
    const fetchProject = async () => {
      if (projectId) {
        try {
          const response = await fetch(`/api/projects/${projectId}`);
          if (response.ok) {
            const projectData = await response.json();
            setSelectedProject(projectData);
          } else {
            console.error('Project not found');
          }
        } catch (error) {
          console.error('Error fetching project:', error);
        }
      }
      setLoading(false);
    };

    fetchProject();
  }, [projectId]);

  if (loading) {
    return <div>Loading...</div>;
  }

  const handleSaveProject = (updatedProject) => {
    console.log('Saving project:', updatedProject);
    setSelectedProject(updatedProject);
    setIsEditing(false);
  };

  const handleDeleteProject = async () => {
    if (window.confirm('Are you sure you want to delete this project? This action cannot be undone.')) {
      try {
        const response = await fetch(`/api/projects/${projectId}`, {
          method: 'DELETE'
        });
        
        if (response.ok) {
          alert('Project deleted successfully!');
          navigate('/profile');
        } else {
          alert('Failed to delete project');
        }
      } catch (error) {
        alert('Failed to delete project. Please try again.');
      }
    }
  };

  if (!selectedProject || !currentUser) {
    return <div>Loading...</div>;
  }

  const isOwner = selectedProject.owner?.id === currentUser.id || 
                  selectedProject.owner?.id === currentUser._id || 
                  selectedProject.owner === currentUser.id || 
                  selectedProject.owner === currentUser._id;

  return (
    <div className="project-page">
      <Header currentUser={currentUser} />
      
      <main className="project-content">
        <section className="project-main">
          {isEditing ? (
            <EditProject 
              project={selectedProject}
              onSave={handleSaveProject}
              onCancel={() => setIsEditing(false)}
            />
          ) : (
            <>
              <Project project={selectedProject} />
              {isOwner && (
                <div className="project-actions">
                  <button onClick={() => setIsEditing(true)}>Edit Project</button>
                  <button onClick={handleDeleteProject} style={{ backgroundColor: '#dc3545', marginLeft: '10px' }}>Delete Project</button>
                </div>
              )}
            </>
          )}
          
          <FilesList projectId={projectId} />
        </section>
        
        <aside className="project-sidebar">
          <Messages projectId={projectId} isOwner={isOwner} />
        </aside>
      </main>
    </div>
  );
};

export default ProjectPage;