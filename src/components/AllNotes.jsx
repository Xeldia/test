import React, { useState, useEffect } from 'react';
import './AllNotes.css';

const AllNotes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadNotes = async () => {
    setLoading(true);
    setError('');
    
    try {
      const { notesAPI } = await import('../services/api');
      const data = await notesAPI.getAllNotes();
      setNotes(data);
    } catch (error) {
      setError('Failed to load notes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes();
    
    // Listen for note creation events
    const handleNoteCreated = () => {
      loadNotes();
    };
    
    window.addEventListener('noteCreated', handleNoteCreated);
    
    return () => {
      window.removeEventListener('noteCreated', handleNoteCreated);
    };
  }, []);

  return (
    <div className="card">
      <h2>All Notes</h2>
      <button onClick={loadNotes} className="btn btn-secondary" disabled={loading}>
        {loading ? 'Loading...' : 'Refresh All Notes'}
      </button>
      
      <div className="notes-container">
        {loading && <p className="loading">Loading all notes...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && notes.length === 0 && (
          <p className="no-notes">No notes found.</p>
        )}
        {!loading && !error && notes.length > 0 && (
          <div className="notes-table-wrapper">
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

export default AllNotes;
