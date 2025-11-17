import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import './Home.css'

export default function Home() {
  const navigate = useNavigate()

  const handleGetStarted = () => {
    navigate('/register')
  }

  return (
    <div className="home-container">
      <div className="hero">
        <h1>Welcome to NoteHub</h1>
        <p>Your collaborative vault for class notes</p>
        <div className="hero-buttons">
          <button className="btn-primary" onClick={handleGetStarted}>Get Started</button>
          <button className="btn-secondary" onClick={() => window.scrollTo({ top: document.querySelector('.features').offsetTop, behavior: 'smooth' })}>Learn More</button>
        </div>
      </div>

      <div className="features">
        <h2>Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>📝 Upload Notes</h3>
            <p>Share your class notes with the community</p>
          </div>
          <div className="feature-card">
            <h3>🔍 Search Easily</h3>
            <p>Find notes by subject, course, or tags</p>
          </div>
          <div className="feature-card">
            <h3>👥 Collaborate</h3>
            <p>Connect with classmates and learn together</p>
          </div>
          <div className="feature-card">
            <h3>📚 Organized</h3>
            <p>Keep all your notes organized by subject</p>
          </div>
        </div>
      </div>
    </div>
  )
}
