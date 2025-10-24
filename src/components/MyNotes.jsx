import React, { useEffect, useState } from 'react';
import './MyNotes.css';

const MyNotes = ({ defaultUserId }) => {
  const [userId, setUserId] = useState('');
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [viewMode, setViewMode] = useState('filter'); // 'filter' or 'all'

  // Allow passing an explicit id to avoid stale state reads in async contexts
  const loadUserNotes = async (explicitId) => {
    const idToUse = explicitId ?? userId;
    if (!idToUse) {
      setError('Please enter a User ID');
      return;
    }

    setLoading(true);
    setError('');
    setViewMode('filter');
    
    try {
      const { notesAPI } = await import('../services/api');
      const data = await notesAPI.getUserNotes(parseInt(idToUse));
      console.log('Filtered notes data:', data);
      // Defensive: normalize any tuple entries just in case
      const normalized = (Array.isArray(data) ? data : []).map((n) => {
        if (Array.isArray(n)) {
          const [note, date] = n;
          return { note, date, firstname: '', lastname: '' };
        }
        return n;
      });
      setNotes(normalized);
    } catch (err) {
      setError(err.message || 'Failed to load notes. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  const loadAllNotes = async () => {
    setLoading(true);
    setError('');
    setViewMode('all');
    setUserId('');
    
    try {
      const { notesAPI } = await import('../services/api');
      const data = await notesAPI.getAllNotes();
      console.log('All notes data:', data);
      setNotes(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Failed to load all notes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      loadUserNotes();
    }
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    loadUserNotes();
  };

  // When defaultUserId changes (after successful registration), set field and auto-load
  useEffect(() => {
    if (defaultUserId) {
      setUserId(defaultUserId.toString());
      // Call with the explicit ID to avoid reading stale state
      loadUserNotes(defaultUserId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultUserId]);

  // Also listen for noteCreated events and refresh
  useEffect(() => {
    const handler = () => {
      if (viewMode === 'filter' && userId) {
        loadUserNotes(userId);
      } else if (viewMode === 'all') {
        loadAllNotes();
      }
    };
    window.addEventListener('noteCreated', handler);
    return () => window.removeEventListener('noteCreated', handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, viewMode]);

  return (
    <div className="card">
      <h2>Filter by ID</h2>
      <div className="form-group">
        <label htmlFor="viewUserId">Enter User ID to Filter:</label>
        <form onSubmit={handleSubmit} className="input-group">
          <input
            type="number"
            id="viewUserId"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="e.g. 39685"
            disabled={loading}
          />
          <button 
            type="submit"
            className="btn btn-secondary"
            disabled={loading}
          >
            {loading && viewMode === 'filter' ? 'Filtering...' : 'Filter Notes'}
          </button>
          <button 
            type="button"
            onClick={loadAllNotes} 
            className="btn btn-secondary"
            disabled={loading}
            style={{ marginLeft: '10px' }}
          >
            {loading && viewMode === 'all' ? 'Loading...' : 'Show All Notes'}
          </button>
        </form>
      </div>
      
      <div className="notes-container">
        {loading && <p className="loading">{viewMode === 'filter' ? 'Filtering notes...' : 'Loading all notes...'}</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && notes.length === 0 && (
          <p className="no-notes">
            {viewMode === 'filter' && userId 
              ? `No notes found for User ID: ${userId}` 
              : 'No notes found. Click "Show All Notes" to load data.'}
          </p>
        )}
        {!loading && !error && notes.length > 0 && (
          <div className="notes-table-wrapper">
            <div className="table-caption">
              <strong>Total Records: {notes.length}</strong>
              {viewMode === 'filter' && userId && ` (Filtered by User #${userId})`}
            </div>
            <table className="notes-table">
              <thead>
                <tr>
                  <th>FirstName</th>
                  <th>LastName</th>
                  <th>Note</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {notes.map((note, index) => (
                  <tr key={note.id || note.note_id || index}>
                    <td>{note.firstname || ''}</td>
                    <td>{note.lastname || ''}</td>
                    <td>{note.note || note.note_text || ''}</td>
                    <td>{note.date || (note.created_at ? new Date(note.created_at).toLocaleTimeString() : '')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyNotes;
