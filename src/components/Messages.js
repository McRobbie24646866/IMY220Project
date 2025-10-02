// frontend/src/components/Messages.js
import React, { useState, useEffect } from 'react';
import CommitForm from './CommitForm.js';

const Messages = ({ messages, projectId, isOwner = false }) => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchActivities = async () => {
    if (!projectId) {
      setLoading(false);
      return;
    }
    
    try {
      console.log('Fetching activities for project:', projectId);
      const response = await fetch(`/api/projects/${projectId}/activities`);
      const data = await response.json();
      console.log('Activities response:', data);
      setActivities(data);
    } catch (error) {
      console.error('Error fetching activities:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!messages && projectId) {
      fetchActivities();
    } else {
      setLoading(false);
    }
  }, [messages, projectId]);


  if (loading) {
    return <div>Loading activities...</div>;
  }

  const displayMessages = messages || activities.map(activity => ({
    id: activity._id,
    type: activity.action,
    user: activity.user,
    message: activity.message,
    timestamp: activity.timestamp,
    files: activity.metadata?.files || []
  }));

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  const getMessageIcon = (type) => {
    if (type === 'commit') return '📝';
    if (type === 'file_added') return '➕';
    if (type === 'file_updated') return '✏️';
    if (type === 'file_deleted') return '🗑️';
    return type === 'check-in' ? '🔵' : '🟢';
  };

  return (
    <section className="messages">
      <header>
        <h3>Project Activity</h3>
      </header>
      
      {projectId && isOwner && <CommitForm projectId={projectId} onCommitAdded={fetchActivities} />}
      
      <main className="messages-list">
        {displayMessages.length > 0 ? (
          displayMessages.map(message => (
            <article key={message.id} className={`message ${message.type}`}>
              <div className="message-header">
                <span className="message-icon">{getMessageIcon(message.type)}</span>
                <span className="message-user">{message.user?.username || 'Unknown'}</span>
                <span className="message-type">{message.type}</span>
                <time className="message-time">{formatTimestamp(message.timestamp)}</time>
              </div>
              <div className="message-content">
                <p>{message.message}</p>
                {message.files && message.files.length > 0 && (
                  <div className="message-files">
                    <span>Files: </span>
                    {message.files.map((file, index) => (
                      <span key={index} className="file-badge">{file}</span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))
        ) : (
          <p>No activity yet</p>
        )}
      </main>
    </section>
  );
};

export default Messages;