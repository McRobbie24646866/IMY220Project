// frontend/src/components/ProjectPreview.js
import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProjectPreview = ({ project }) => {
  const navigate = useNavigate();

  const handleProjectClick = () => {
    navigate(`/projects/${project._id}`);
  };
  return (
    <article className="project-preview" onClick={handleProjectClick} style={{ cursor: 'pointer' }}>
      <header>
        <h3>{project.title}</h3>
        <p className="project-owner">By: {project.owner?.username || 'Unknown'}</p>
      </header>
      <main>
        <p className="project-description">{project.description}</p>
        <div className="project-stats">
          <span>Contributors: {project.contributors.length}</span>
          <span>Files: {project.fileCount || 0}</span>
          <span>Last Updated: {project.lastUpdated}</span>
        </div>
      </main>
      <footer>
        <div className="project-tags">
          {(project.tags || []).map((tag, index) => (
            <span key={index} className="tag">{tag}</span>
          ))}
        </div>
      </footer>
    </article>
  );
};

export default ProjectPreview;