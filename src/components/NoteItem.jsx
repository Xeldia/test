import React from 'react';
import './NoteItem.css';

const NoteItem = ({ note }) => {
  const formatDate = (dateString) => {
    if (!dateString) return 'Unknown date';
    try {
      return new Date(dateString).toLocaleString();
    } catch (error) {
      return 'Unknown date';
    }
  };

  const getUserName = () => {
    if (note.firstname && note.lastname) {
      return `${note.firstname} ${note.lastname}`;
    }
    if (note.user_id) {
      return `User #${note.user_id}`;
    }
    return 'Anonymous';
  };

  const noteId = note.id || note.note_id || 'N/A';
  const noteContent = note.note || note.note_text || '';
  const date = formatDate(note.created_at);

  return (
    <div className="note-item">
      <div className="note-header">
        <span className="note-author">{getUserName()}</span>
        <span className="note-date">{date}</span>
      </div>
      <div className="note-content">{noteContent}</div>
      <div className="note-footer">
        <span className="note-id">Note ID: {noteId}</span>
      </div>
    </div>
  );
};

export default NoteItem;
