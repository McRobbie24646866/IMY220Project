import React, { useState } from 'react';

const CommitForm = ({ projectId, onCommitAdded }) => {
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim() || !projectId) return;
    
    setSubmitting(true);
    try {
      const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
      const response = await fetch(`/api/projects/${projectId}/activities`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'user': JSON.stringify(currentUser)
        },
        body: JSON.stringify({
          action: 'commit',
          message: message,
          metadata: { files: [] }
        })
      });
      
      if (response.ok) {
        setMessage('');
        if (onCommitAdded) onCommitAdded();
      }
    } catch (error) {
      console.error('Error creating commit:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="commit-form">
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Enter commit message..."
        disabled={submitting}
      />
      <button type="submit" disabled={submitting || !message.trim()}>
        {submitting ? 'Committing...' : 'Commit'}
      </button>
    </form>
  );
};

export default CommitForm;