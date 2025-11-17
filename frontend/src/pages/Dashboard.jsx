import { useState, useEffect } from 'react'
import axios from 'axios'
import Sidebar from '../components/Sidebar'
import './Dashboard.css'

export default function Dashboard() {
  const [notes, setNotes] = useState([])
  const [filteredNotes, setFilteredNotes] = useState([])
  const [newNote, setNewNote] = useState({ title: '', subject: '', description: '', content: '', author: '' })
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [showAddForm, setShowAddForm] = useState(false)

  // Fetch notes on component mount
  useEffect(() => {
    fetchNotes()
  }, [])

  // Apply filters when notes or filter changes
  useEffect(() => {
    applyFilters()
  }, [notes, selectedFilter, searchQuery])

  const fetchNotes = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/notes')
      setNotes(response.data)
    } catch (error) {
      console.error('Error fetching notes:', error)
    }
  }

  const applyFilters = () => {
    let filtered = [...notes]

    // Apply filter
    if (selectedFilter === 'all') {
      // Show all notes
    } else if (selectedFilter === 'favorites') {
      filtered = filtered.filter(note => note.liked)
    } else if (selectedFilter === 'my-notes') {
      filtered = filtered.filter(note => note.author === 'You')
    } else {
      // Filter by subject
      filtered = filtered.filter(note => note.subject === selectedFilter)
    }

    // Apply search
    if (searchQuery) {
      filtered = filtered.filter(note =>
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    setFilteredNotes(filtered)
  }

  const handleAddNote = async () => {
    if (!newNote.title || !newNote.subject) {
      alert('Please fill in title and subject')
      return
    }

    setLoading(true)
    try {
      const response = await axios.post('http://localhost:5000/api/notes', {
        ...newNote,
        author: newNote.author || 'You'
      })
      setNotes([...notes, response.data])
      setNewNote({ title: '', subject: '', description: '', content: '', author: '' })
      setShowAddForm(false)
      alert('Note added successfully!')
    } catch (error) {
      console.error('Error adding note:', error)
      alert('Failed to add note')
    } finally {
      setLoading(false)
    }
  }

  const handleLikeNote = async (id) => {
    try {
      const response = await axios.post(`http://localhost:5000/api/notes/${id}/like`)
      setNotes(notes.map(note => note.id === id ? response.data : note))
    } catch (error) {
      console.error('Error liking note:', error)
    }
  }

  const handleDeleteNote = async (id) => {
    if (confirm('Are you sure you want to delete this note?')) {
      try {
        await axios.delete(`http://localhost:5000/api/notes/${id}`)
        setNotes(notes.filter(note => note.id !== id))
        alert('Note deleted!')
      } catch (error) {
        console.error('Error deleting note:', error)
        alert('Failed to delete note')
      }
    }
  }

  return (
    <div className="dashboard-layout">
      <Sidebar onFilterChange={setSelectedFilter} selectedFilter={selectedFilter} />
      
      <div className="main-content">
        <div className="content-header">
          <div className="header-top">
            <div className="search-bar">
              <input
                type="text"
                placeholder="Search notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>
            <button className="btn-add-note" onClick={() => setShowAddForm(!showAddForm)}>
              + Upload Notes
            </button>
            <button className="btn-folder">📁 Create Folder</button>
          </div>
        </div>

        {showAddForm && (
          <div className="add-note-form">
            <h2>Create New Note</h2>
            <div className="form-grid">
              <input
                type="text"
                placeholder="Note Title *"
                value={newNote.title}
                onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
              />
              <input
                type="text"
                placeholder="Subject *"
                value={newNote.subject}
                onChange={(e) => setNewNote({ ...newNote, subject: e.target.value })}
              />
              <input
                type="text"
                placeholder="Author (optional)"
                value={newNote.author}
                onChange={(e) => setNewNote({ ...newNote, author: e.target.value })}
              />
              <input
                type="text"
                placeholder="Description"
                value={newNote.description}
                onChange={(e) => setNewNote({ ...newNote, description: e.target.value })}
              />
            </div>
            <textarea
              placeholder="Note Content"
              value={newNote.content}
              onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
              rows="4"
            ></textarea>
            <div className="form-actions">
              <button className="btn-primary" onClick={handleAddNote} disabled={loading}>
                {loading ? 'Adding...' : 'Add Note'}
              </button>
              <button className="btn-cancel" onClick={() => setShowAddForm(false)}>Cancel</button>
            </div>
          </div>
        )}

        <div className="notes-container">
          <h2 className="section-title">
            {selectedFilter === 'all' && 'All Notes'}
            {selectedFilter === 'favorites' && 'Favorites'}
            {selectedFilter === 'my-notes' && 'My Notes'}
            {selectedFilter === 'shared' && 'Shared with Me'}
            {!['all', 'favorites', 'my-notes', 'shared'].includes(selectedFilter) && selectedFilter}
          </h2>

          {filteredNotes.length === 0 ? (
            <div className="empty-state">
              <p>No notes found. Create one or explore others!</p>
            </div>
          ) : (
            <div className="notes-grid">
              {filteredNotes.map((note) => (
                <div key={note.id} className="note-card" style={{ borderLeftColor: note.color }}>
                  <div className="note-header">
                    <h3>{note.title}</h3>
                    <span className="subject-tag" style={{ backgroundColor: note.color }}>
                      {note.subject}
                    </span>
                  </div>
                  
                  <p className="note-description">{note.description}</p>
                  
                  {note.content && (
                    <p className="note-content">{note.content.substring(0, 80)}...</p>
                  )}
                  
                  <div className="note-meta">
                    <span className="author">by {note.author}</span>
                    <span className="date">
                      {new Date(note.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="note-actions">
                    <button
                      className={`btn-like ${note.liked ? 'liked' : ''}`}
                      onClick={() => handleLikeNote(note.id)}
                    >
                      ❤️ {note.likes}
                    </button>
                    <button className="btn-share">📤 Share</button>
                    <button
                      className="btn-delete"
                      onClick={() => handleDeleteNote(note.id)}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
