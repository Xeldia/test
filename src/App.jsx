import React, { useState } from 'react';
import UserRegistration from './components/UserRegistration';
import CreateNote from './components/CreateNote';
import MyNotes from './components/MyNotes';
import AllNotes from './components/AllNotes';
import LeftSidebar from './components/LeftSidebar';
import RightSidebar from './components/RightSidebar';
import './App.css';

function App() {
  const [currentUserId, setCurrentUserId] = useState(null);

  const handleUserCreated = (userId) => {
    setCurrentUserId(userId);
  };

  return (
    <div className="app">
      <div className="container">
        <header>
          <h1>NOTE APP</h1>
          <p className="subtitle">Create, share, and manage your notes</p>
        </header>

        <div className="main-layout">
          <LeftSidebar />
          
          <div className="content-area">
            <div className="grid-container">
              <UserRegistration onUserCreated={handleUserCreated} />
              <CreateNote defaultUserId={currentUserId} />
            </div>

            <div className="grid-container">
              <MyNotes defaultUserId={currentUserId} />
              <AllNotes />
            </div>
          </div>

          <RightSidebar />
        </div>

        <footer>
          <p>Midterms Exam</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
