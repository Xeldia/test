# 📝 My Notes App

A modern, responsive Notes application built with React and Vite that allows users to create, share, and manage notes through a RESTful API.

## ✨ Features

- **User Registration**: Create new user accounts with first and last name
- **Create Notes**: Post notes associated with your user ID
- **View Personal Notes**: Filter and view only your notes by user ID
- **View All Notes**: Browse all notes from all users in the system
- **Real-time Updates**: Automatically refresh notes after creation
- **Responsive Design**: Beautiful, mobile-friendly interface
- **Modern UI**: Gradient backgrounds, smooth animations, and clean design

## 🚀 Technologies Used

- **React 18**: Modern React with Hooks
- **Vite**: Fast build tool and development server
- **CSS3**: Custom styling with animations and responsive design
- **Fetch API**: For HTTP requests to the backend

## 📋 API Endpoints

The app integrates with the following API endpoints:

### 1. Get All Notes
- **URL**: `http://hyeumine.com/notesposted.php`
- **Method**: GET
- **Description**: Displays all notes and users in the database
- **Returns**: JSON array of all notes with user information

### 2. Get User Notes
- **URL**: `http://hyeumine.com/mynotes.php`
- **Method**: GET
- **Parameters**: 
  - `id` (integer): User ID
- **Description**: Displays all notes created by a specific user
- **Returns**: JSON array of notes

### 3. Create New Note
- **URL**: `http://hyeumine.com/newnote.php`
- **Method**: POST
- **Parameters**:
  - `id` (integer): User ID
  - `note` (text): Note content
- **Description**: Inserts a new note into the database

### 4. Create New User
- **URL**: `http://hyeumine.com/newuser.php`
- **Method**: POST
- **Parameters**:
  - `firstname` (text): User's first name
  - `lastname` (text): User's last name
- **Description**: Registers a new user
- **Returns**: JSON object with user details including ID

## 🛠️ Installation

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Setup Steps

1. **Navigate to the project directory**:
   ```powershell
   cd Z:\L24X12W18\Midterms
   ```

2. **Install dependencies**:
   ```powershell
   npm install
   ```

3. **Start the development server**:
   ```powershell
   npm run dev
   ```

4. **Open your browser**:
   - The app will be available at `http://localhost:5173`
   - Vite will display the exact URL in the terminal

## 📖 Usage Guide

### 1. Register a New User
1. Fill in your first name and last name in the "Register New User" section
2. Click "Register User"
3. Your User ID will be displayed in a success message
4. The User ID is automatically filled in the "Create New Note" section

### 2. Create a Note
1. Enter your User ID (or use the auto-filled ID after registration)
2. Type your note content in the text area
3. Click "Post Note"
4. Your note will appear in the "All Notes" section automatically

### 3. View Your Notes
1. Enter your User ID in the "View My Notes" section
2. Click "Load My Notes" or press Enter
3. All your notes will be displayed

### 4. View All Notes
- Click "Refresh All Notes" to see all notes from all users
- Notes are automatically loaded when the app starts

## 📁 Project Structure

```
Midterms/
├── index.html                      # Main HTML file
├── package.json                    # Dependencies and scripts
├── vite.config.js                  # Vite configuration
├── .gitignore                      # Git ignore file
└── src/
    ├── main.jsx                    # React entry point
    ├── index.css                   # Global styles
    ├── App.jsx                     # Main App component
    ├── App.css                     # App styles
    ├── services/
    │   └── api.js                  # API service layer
    └── components/
        ├── UserRegistration.jsx    # User registration component
        ├── UserRegistration.css    # User registration styles
        ├── CreateNote.jsx          # Create note component
        ├── CreateNote.css          # Create note styles
        ├── MyNotes.jsx             # User notes view component
        ├── MyNotes.css             # User notes styles
        ├── AllNotes.jsx            # All notes view component
        ├── AllNotes.css            # All notes styles
        ├── NoteItem.jsx            # Individual note component
        └── NoteItem.css            # Note item styles
```

## 🔧 Available Scripts

### Development
```powershell
npm run dev
```
Starts the development server with hot module replacement.

### Build
```powershell
npm run build
```
Creates an optimized production build in the `dist` folder.

### Preview
```powershell
npm run preview
```
Preview the production build locally.

## 🎨 Features Breakdown

### Component Architecture
- **Modular Components**: Each feature is separated into its own React component
- **Reusable NoteItem**: Single component for displaying notes across different views
- **Service Layer**: Centralized API calls in a separate service module

### State Management
- **React Hooks**: Using `useState` and `useEffect` for state management
- **Custom Events**: Communication between components via custom events
- **Prop Passing**: Parent-child communication through props

### User Experience
- **Loading States**: Visual feedback during API calls
- **Error Handling**: User-friendly error messages
- **Success Messages**: Confirmation of successful actions
- **Auto-refresh**: Automatic updates after creating notes
- **Keyboard Support**: Enter key support for quick actions

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

This is a midterm project. For any issues or suggestions, please contact the developer.

## 📄 License

This project is created for educational purposes as part of a midterm examination.

## 👨‍💻 Developer

Built with ❤️ using React and Vite

---

**Last Updated**: October 24, 2025
