// frontend/src/components/Feed.js
import React, { useState, useEffect } from 'react';
import ProjectPreview from './ProjectPreview.js';

const Feed = ({ projects, feedType = 'global', searchTerm = '' }) => {
  const [feedProjects, setFeedProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeed = async () => {
      try {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (!currentUser) return;

        let url;
        if (feedType === 'local') {
          url = `/api/users/${currentUser.id}/feed`;
        } else {
          url = '/api/projects';
        }

        const response = await fetch(url);
        const data = await response.json();
        setFeedProjects(data);
      } catch (error) {
        console.error('Error fetching feed:', error);
      } finally {
        setLoading(false);
      }
    };

    if (!projects) {
      fetchFeed();
    } else {
      setFeedProjects(projects);
      setLoading(false);
    }
  }, [projects, feedType]);

  if (loading) {
    return <div>Loading feed...</div>;
  }

  const displayProjects = feedProjects;

  const filteredProjects = displayProjects;

  const searchedProjects = filteredProjects.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="feed">
      <header>
        <h2>{feedType === 'local' ? 'Local Feed' : 'Global Feed'}</h2>
      </header>
      <main>
        <div className="projects-list">
          {searchedProjects.length > 0 ? (
            searchedProjects.map(project => (
              <ProjectPreview key={project._id} project={project} />
            ))
          ) : (
            <p>No projects found.</p>
          )}
        </div>
      </main>
    </section>
  );
};

export default Feed;