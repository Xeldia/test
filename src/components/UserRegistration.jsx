import React, { useState } from 'react';
import './UserRegistration.css';

const UserRegistration = ({ onUserCreated }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!firstName.trim() || !lastName.trim()) {
      setMessage({ text: 'Please fill in all fields', type: 'error' });
      return;
    }

    setLoading(true);
    setMessage({ text: '', type: '' });

    try {
      const { notesAPI } = await import('../services/api');
      const result = await notesAPI.createUser(firstName.trim(), lastName.trim());
      
      const userId = result.id || result.user_id;
      setMessage({ 
        text: `User registered successfully! Your User ID is: ${userId}`, 
        type: 'success' 
      });
      
      setFirstName('');
      setLastName('');
      
      if (onUserCreated && userId) {
        onUserCreated(userId);
      }
    } catch (error) {
      setMessage({ 
        text: 'Failed to register user. Please try again.', 
        type: 'error' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Register New User</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="firstName">First Name:</label>
          <input
            type="text"
            id="firstName"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            disabled={loading}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="lastName">Last Name:</label>
          <input
            type="text"
            id="lastName"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            disabled={loading}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Registering...' : 'Register User'}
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

export default UserRegistration;
