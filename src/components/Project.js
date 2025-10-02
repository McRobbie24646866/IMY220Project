// frontend/src/components/Project.js
import React from 'react';

const Project = ({ project }) => {
  if (!project) {
    return <div>Loading project...</div>;
  }

  const displayProject = project;

  return (
    <article className="project-detail">
      <header className="project-header">
        <h1>{displayProject.title}</h1>
        <div className="project-meta">
          <span>Created: {displayProject.createdDate}</span>
          <span>Last Updated: {displayProject.lastUpdated}</span>
          <span>Status: {displayProject.status}</span>
          <span>Files: {displayProject.fileCount}</span>
        </div>
      </header>
      
      <main className="project-content">
        <section className="project-description">
          <h2>Description</h2>
          <p>{displayProject.description}</p>
        </section>
        
        <section className="project-technologies">
          <h3>Technologies</h3>
          <div className="tech-tags">
            {(displayProject.tags || []).map((tag, index) => (
              <span key={index} className="tech-tag">{tag}</span>
            ))}
          </div>
        </section>
        
        <section className="project-info">
          <h3>Project Details</h3>
          <p><strong>Created:</strong> {new Date(displayProject.createdDate).toLocaleDateString()}</p>
          <p><strong>Last Updated:</strong> {new Date(displayProject.lastUpdated).toLocaleDateString()}</p>
          <p><strong>Visibility:</strong> {displayProject.isPublic ? 'Public' : 'Private'}</p>
        </section>
        

      </main>
    </article>
  );
};

export default Project;