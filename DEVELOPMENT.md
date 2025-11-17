# NoteHub Development Guide

## Project Overview

NoteHub is a full-stack web application for students to upload, organize, and share class notes. The project is structured with a React frontend and Node.js/Express backend.

## Project Structure

```
NoteHub3/
├── backend/                 # Node.js Express API
│   ├── src/
│   │   ├── models/         # MongoDB schemas
│   │   │   ├── User.js
│   │   │   └── Note.js
│   │   ├── routes/         # API routes
│   │   │   └── auth.js
│   │   ├── middleware/     # Auth & validation
│   │   │   └── auth.js
│   │   └── server.js       # Express server
│   ├── package.json
│   └── .env.example
├── frontend/               # React.js UI
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── App.jsx         # Main App component
│   │   ├── main.jsx        # Entry point
│   │   └── index.css       # Global styles
│   ├── vite.config.js
│   └── package.json
└── README.md

```

## Getting Started

### Prerequisites

- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file (from `.env.example`):
   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your settings:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/notehub
   JWT_SECRET=your_secret_key_here
   NODE_ENV=development
   ```

5. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open http://localhost:3000 in your browser

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Notes (TODO - implement these routes)
- `GET /api/notes` - Get all notes
- `POST /api/notes` - Create new note
- `GET /api/notes/:id` - Get specific note
- `PUT /api/notes/:id` - Update note
- `DELETE /api/notes/:id` - Delete note

## Features to Implement

- [x] User authentication (Register/Login)
- [x] Basic UI components
- [ ] Note CRUD operations
- [ ] Search & filter functionality
- [ ] Subject-based organization
- [ ] Like/download tracking
- [ ] User profiles
- [ ] Note sharing
- [ ] File upload support
- [ ] Comments/collaboration features

## Tech Stack

### Backend
- Express.js - Web framework
- MongoDB - Database
- Mongoose - ODM
- JWT - Authentication
- bcryptjs - Password hashing
- Multer - File uploads
- CORS - Cross-origin requests

### Frontend
- React 18 - UI library
- Vite - Build tool
- React Router - Navigation
- Axios - HTTP client
- CSS3 - Styling

## Contribution Guidelines

1. Create a new branch for each feature
2. Follow existing code style
3. Commit with clear messages
4. Submit pull requests with descriptions

## License

MIT License
