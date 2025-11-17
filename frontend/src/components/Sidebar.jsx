import { useState, useEffect } from 'react'
import './Sidebar.css'

export default function Sidebar({ onFilterChange, selectedFilter }) {
  const [subjects, setSubjects] = useState([])

  useEffect(() => {
    fetchSubjects()
  }, [])

  const fetchSubjects = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/subjects')
      const data = await response.json()
      setSubjects(data)
    } catch (error) {
      console.error('Error fetching subjects:', error)
    }
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>📚 NoteHub</h2>
      </div>

      <nav className="sidebar-nav">
        <button
          className={`nav-item ${selectedFilter === 'all' ? 'active' : ''}`}
          onClick={() => onFilterChange('all')}
        >
          📋 All Notes
        </button>
        <button
          className={`nav-item ${selectedFilter === 'my-notes' ? 'active' : ''}`}
          onClick={() => onFilterChange('my-notes')}
        >
          ✍️ My Notes
        </button>
        <button
          className={`nav-item ${selectedFilter === 'favorites' ? 'active' : ''}`}
          onClick={() => onFilterChange('favorites')}
        >
          ⭐ Favorites
        </button>
        <button
          className={`nav-item ${selectedFilter === 'shared' ? 'active' : ''}`}
          onClick={() => onFilterChange('shared')}
        >
          👥 Shared with Me
        </button>
      </nav>

      <div className="sidebar-section">
        <h3>Subjects</h3>
        <div className="subject-list">
          {subjects.map((subject) => (
            <button
              key={subject}
              className={`subject-item ${selectedFilter === subject ? 'active' : ''}`}
              onClick={() => onFilterChange(subject)}
            >
              {subject}
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-footer">
        <button className="settings-btn">⚙️ Settings</button>
      </div>
    </aside>
  )
}
