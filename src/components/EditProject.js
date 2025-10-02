// frontend/src/components/EditProject.js
import React, { useState } from 'react';

const EditProject = ({ project, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    title: project?.title || '',
    description: project?.description || '',
    technologies: project?.technologies?.join(', ') || '',
    isPublic: project?.isPublic || true,
    status: project?.status || 'Active'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const updatedProject = {
        ...formData,
        tags: formData.technologies.split(',').map(tech => tech.trim()).filter(tech => tech)
      };
      
      const response = await fetch(`/api/projects/${project._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedProject),
      });
      
      if (response.ok) {
        const result = await response.json();
        alert('Project updated successfully!');
        onSave(result);
      } else {
        alert('Failed to update project');
      }
    } catch (error) {
      alert('Failed to update project. Please try again.');
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <section className="edit-project">
      <header>
        <h2>Edit Project</h2>
      </header>
      <main>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="project-title">Project Title</label>
            <input
              type="text"
              id="project-title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="project-description">Description</label>
            <textarea
              id="project-description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="project-technologies">Technologies (comma separated)</label>
            <input
              type="text"
              id="project-technologies"
              name="technologies"
              value={formData.technologies}
              onChange={handleChange}
              placeholder="React, Node.js, MongoDB"
            />
          </div>

          <div className="form-group">
            <label htmlFor="project-status">Status</label>
            <select
              id="project-status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Active">Active</option>
              <option value="On Hold">On Hold</option>
              <option value="Completed">Completed</option>
              <option value="Archived">Archived</option>
            </select>
          </div>

          <div className="form-group">
            <label>
              <input
                type="checkbox"
                name="isPublic"
                checked={formData.isPublic}
                onChange={handleChange}
              />
              Make project public
            </label>
          </div>

          <div className="form-actions">
            <button type="submit">Save Changes</button>
            <button type="button" onClick={onCancel}>Cancel</button>
          </div>
        </form>
      </main>
    </section>
  );
};

export default EditProject;