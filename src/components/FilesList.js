// frontend/src/components/FilesList.js
import React, { useState } from 'react';

const FilesList = ({ files, projectId }) => {
  const [expandedFolders, setExpandedFolders] = useState(new Set());
  const [showAddFile, setShowAddFile] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [filesList, setFilesList] = useState([]);
  const [loading, setLoading] = useState(true);



  const fetchFiles = async () => {
    if (!projectId) {
      setFilesList([]);
      setLoading(false);
      return;
    }
    
    try {
      const response = await fetch(`/api/projects/${projectId}/files`);
      const data = await response.json();
      setFilesList(data);
    } catch (error) {
      console.error('Error fetching files:', error);
      setFilesList([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddFile = async () => {
    if (newFileName.trim()) {
      if (projectId) {
        try {
          const response = await fetch(`/api/projects/${projectId}/files`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              name: newFileName,
              type: 'file',
              size: '0 KB'
            }),
          });
          
          if (response.ok) {
            const newFile = await response.json();
            setFilesList(prev => [...prev, newFile]);
          }
        } catch (error) {
          console.error('Error adding file:', error);
        }
      } else {
        const newFile = {
          id: Date.now(),
          name: newFileName,
          type: 'file',
          size: '0 KB'
        };
        setFilesList(prev => [...prev, newFile]);
      }
      setNewFileName('');
      setShowAddFile(false);
    }
  };

  React.useEffect(() => {
    fetchFiles();
  }, [projectId]);

  if (loading) {
    return <div>Loading files...</div>;
  }

  const displayFiles = filesList;

  const toggleFolder = (folderId) => {
    setExpandedFolders(prev => {
      const newSet = new Set(prev);
      if (newSet.has(folderId)) {
        newSet.delete(folderId);
      } else {
        newSet.add(folderId);
      }
      return newSet;
    });
  };

  const renderFile = (file, level = 0) => {
    const isExpanded = expandedFolders.has(file.id);
    
    return (
      <div key={file.id} className="file-item" style={{ marginLeft: `${level * 20}px` }}>
        <div className="file-info" onClick={() => file.type === 'folder' && toggleFolder(file.id)}>
          <span className="file-icon">
            {file.type === 'folder' ? (isExpanded ? '📂' : '📁') : '📄'}
          </span>
          <span className="file-name">{file.name}</span>
          {file.type === 'file' && <span className="file-size">{file.size}</span>}
        </div>
        {file.type === 'folder' && isExpanded && file.children && (
          <div className="folder-contents">
            {file.children.map(child => renderFile(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <section className="files-list">
      <header>
        <h3>Project Files</h3>
        <button onClick={() => setShowAddFile(true)}>+ Add File</button>
      </header>
      
      {showAddFile && (
        <div className="add-file-form">
          <input
            type="text"
            value={newFileName}
            onChange={(e) => setNewFileName(e.target.value)}
            placeholder="Enter file name..."
          />
          <button onClick={handleAddFile}>Add</button>
          <button onClick={() => setShowAddFile(false)}>Cancel</button>
        </div>
      )}
      <main className="files-tree">
        {displayFiles.length > 0 ? (
          displayFiles.map(file => renderFile(file))
        ) : (
          <p>No files yet. Add some files to get started!</p>
        )}
      </main>
    </section>
  );
};

export default FilesList;