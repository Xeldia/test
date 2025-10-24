import React, { useState, useEffect } from 'react';
import './CreateNote.css';

const CreateNote = ({ defaultUserId }) => {
  const [userId, setUserId] = useState('');
  const [noteText, setNoteText] = useState('');
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (defaultUserId) {
      setUserId(defaultUserId.toString());
    }
  }, [defaultUserId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!userId || !noteText.trim()) {
      setMessage({ text: 'Please fill in all fields', type: 'error' });
      return;
    }

    setLoading(true);
    setMessage({ text: '', type: '' });

    try {
      const { notesAPI } = await import('../services/api');
      await notesAPI.createNote(parseInt(userId), noteText.trim());
      
      setMessage({ 
        text: 'Note posted successfully!', 
        type: 'success' 
      });
      
      setNoteText('');
      
      // Trigger a custom event to refresh all notes
      window.dispatchEvent(new CustomEvent('noteCreated'));
    } catch (error) {
      setMessage({ 
        text: 'Failed to post note. Please try again.', 
        type: 'error' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Create New Note</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="userId">Your User ID:</label>
          <input
            type="number"
            id="userId"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            disabled={loading}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="noteText">Note:</label>
          <textarea
            id="noteText"
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            rows="4"
            disabled={loading}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Posting...' : 'Post Note'}
        </button>
      </form>
      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}
    </div>
  );
};

export default CreateNote;
