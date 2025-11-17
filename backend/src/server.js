import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// In-memory database with preset notes
let noteId = 9;
let notes = [
  {
    id: 1,
    title: 'Algebra Basics',
    subject: 'Mathematics',
    description: 'Fundamental concepts of algebra including equations and variables',
    content: 'Algebra is a branch of mathematics dealing with symbols and the rules for manipulating those symbols.',
    author: 'John Doe',
    color: '#FF6B6B',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 5,
    liked: false
  },
  {
    id: 2,
    title: 'Quantum Mechanics',
    subject: 'Physics',
    description: 'Introduction to quantum theory and wave functions',
    content: 'Quantum mechanics is the fundamental theory providing a description of the physical properties of nature.',
    author: 'Jane Smith',
    color: '#4ECDC4',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 8,
    liked: false
  },
  {
    id: 3,
    title: 'Shakespeare Analysis',
    subject: 'Literature',
    description: 'Deep dive into Shakespearean themes and language',
    content: 'Shakespeare\'s works explore themes of love, power, betrayal, and ambition through intricate plots.',
    author: 'Emma Wilson',
    color: '#95E1D3',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 3,
    liked: false
  },
  {
    id: 4,
    title: 'World History Timeline',
    subject: 'History',
    description: 'Major events from ancient times to modern era',
    content: 'A comprehensive overview of significant historical events that shaped our world.',
    author: 'Mark Johnson',
    color: '#F38181',
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 12,
    liked: false
  },
  {
    id: 5,
    title: 'Data Structures',
    subject: 'Computer Science',
    description: 'Arrays, linked lists, trees, and graphs explained',
    content: 'Understanding data structures is crucial for efficient algorithm design and software development.',
    author: 'Alex Chen',
    color: '#FFD93D',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 15,
    liked: false
  },
  {
    id: 6,
    title: 'Organic Chemistry Reactions',
    subject: 'Chemistry',
    description: 'Common reaction mechanisms and synthesis',
    content: 'Organic chemistry involves the study of carbon-containing compounds and their reactions.',
    author: 'Sarah Lee',
    color: '#6BCB77',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 7,
    liked: false
  },
  {
    id: 7,
    title: 'Cell Biology Basics',
    subject: 'Biology',
    description: 'Cell structures and their functions',
    content: 'Cells are the basic units of life. Understanding their structure and function is fundamental to biology.',
    author: 'Michael Brown',
    color: '#A8E6CF',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 6,
    liked: false
  },
  {
    id: 8,
    title: 'Global Economics',
    subject: 'Economics',
    description: 'Supply, demand, and market dynamics',
    content: 'Economics is the study of how societies manage scarce resources and production of goods.',
    author: 'Lisa Wong',
    color: '#FFB6D9',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 4,
    liked: false
  }
];

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'NoteHub API is running' });
});

// Get all notes
app.get('/api/notes', (req, res) => {
  const { search } = req.query;
  
  if (search) {
    const filtered = notes.filter(note =>
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.subject.toLowerCase().includes(search.toLowerCase()) ||
      note.description.toLowerCase().includes(search.toLowerCase())
    );
    return res.json(filtered);
  }
  
  res.json(notes);
});

// Get notes by subject
app.get('/api/notes/subject/:subject', (req, res) => {
  const { subject } = req.params;
  const filtered = notes.filter(note => 
    note.subject.toLowerCase() === subject.toLowerCase()
  );
  res.json(filtered);
});

// Get all unique subjects
app.get('/api/subjects', (req, res) => {
  const subjects = [...new Set(notes.map(note => note.subject))];
  res.json(subjects);
});

// Add a new note
app.post('/api/notes', (req, res) => {
  const { title, subject, description, content, author } = req.body;
  
  if (!title || !subject) {
    return res.status(400).json({ error: 'Title and subject are required' });
  }

  const colors = ['#FF6B6B', '#4ECDC4', '#95E1D3', '#F38181', '#FFD93D', '#6BCB77', '#A8E6CF', '#FFB6D9'];
  
  const newNote = {
    id: noteId++,
    title,
    subject,
    description: description || '',
    content: content || '',
    author: author || 'Anonymous',
    color: colors[Math.floor(Math.random() * colors.length)],
    createdAt: new Date().toISOString(),
    likes: 0,
    liked: false
  };

  notes.push(newNote);
  res.status(201).json(newNote);
});

// Like/Unlike a note
app.post('/api/notes/:id/like', (req, res) => {
  const note = notes.find(n => n.id === parseInt(req.params.id));
  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }
  
  if (note.liked) {
    note.likes -= 1;
    note.liked = false;
  } else {
    note.likes += 1;
    note.liked = true;
  }
  
  res.json(note);
});

// Delete a note
app.delete('/api/notes/:id', (req, res) => {
  const { id } = req.params;
  notes = notes.filter(note => note.id !== parseInt(id));
  res.json({ message: 'Note deleted' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`NoteHub backend running on port ${PORT}`);
});
