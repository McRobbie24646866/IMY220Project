// frontend/src/components/CreateProject.js
import React, { useState } from 'react';

const CreateProject = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tags: '',
    isPublic: true
  });
  
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Project title is required';
    } else if (formData.title.length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Project description is required';
    } else if (formData.description.length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Submit button clicked!');
    if (validateForm()) {
      console.log('Form validation passed!');
      try {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        console.log('CreateProject - currentUser from localStorage:', currentUser);
        
        // Get the actual user ID - try both _id and id
        const userId = currentUser.id || currentUser._id;
        console.log('CreateProject - using userId:', userId);
        
        if (!userId) {
          setErrors({ title: 'User not found. Please sign in again.' });
          return;
        }
        
        const projectData = {
          ...formData,
          tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
          ownerId: userId
        };
        console.log('CreateProject - sending data:', projectData);
        
        const response = await fetch('/api/projects', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(projectData),
        });

        console.log('CreateProject - response status:', response.status);
        const result = await response.json();
        console.log('CreateProject - response data:', result);

        if (response.ok) {
          console.log('CreateProject - success, calling onSubmit');
          alert('Project created successfully!');
          onSubmit(result);
          setFormData({ title: '', description: '', tags: '', isPublic: true });
        } else {
          console.error('CreateProject - error:', result.error);
          alert('Failed to create project: ' + (result.error || 'Unknown error'));
          setErrors({ title: result.error || 'Failed to create project' });
        }
      } catch (error) {
        console.error('CreateProject - catch error:', error);
        alert('Failed to create project. Please try again.');
        setErrors({ title: 'Failed to create project. Please try again.' });
      }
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
    <section className="create-project" style={{
      background: 'rgba(255, 255, 255, 0.95)',
      border: '1px solid rgba(139, 126, 216, 0.3)',
      borderRadius: '8px',
      padding: '2rem',
      marginTop: '1rem',
      boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)'
    }}>
      <header>
        <h2>Create New Project</h2>
      </header>
      <main>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Project Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className={errors.title ? 'error' : ''}
            />
            {errors.title && <span className="error-message">{errors.title}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className={errors.description ? 'error' : ''}
            />
            {errors.description && <span className="error-message">{errors.description}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="tags">Tags (comma separated)</label>
            <input
              type="text"
              id="tags"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="react, javascript, web"
            />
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
            <button type="submit" onClick={() => console.log('Button clicked!')}>Create Project</button>
            <button type="button" onClick={onCancel}>Cancel</button>
          </div>
        </form>
      </main>
    </section>
  );
};

export default CreateProject;