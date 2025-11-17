import { useNavigate } from 'react-router-dom'
import '../App.css'

export default function Navbar() {
  const navigate = useNavigate()

  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => navigate('/')}>
        📚 NoteHub
      </div>
      <div className="navbar-links">
        <a onClick={() => navigate('/')}>Notes</a>
      </div>
    </nav>
  )
}
