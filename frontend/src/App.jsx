import { useState, useEffect } from 'react'
import api from './api'
import './App.css'

function App() {
  const [notes, setNotes] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [showArchived, setShowArchived] = useState(false)

  useEffect(() => {
    fetchNotes()
  }, [showArchived])

  const fetchNotes = async () => {
    try {
      const response = await api.get(`/notes/?archived=${showArchived}`)
      setNotes(response.data)
    } catch (error) {
      console.error("Error cargando notas:", error)
    }
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      await api.post('/notes/', { title, content })
      setTitle('')
      setContent('')
      fetchNotes()
    } catch (error) {
      console.error("Error creando nota:", error)
    }
  }

  const toggleArchive = async (note) => {
    try {
      await api.patch(`/notes/${note.id}`, { is_archived: !note.is_archived })
      fetchNotes()
    } catch (error) {
      console.error("Error actualizando nota:", error)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm("¿Seguro que quieres eliminar esta nota?")) {
      try {
        await api.delete(`/notes/${id}`)
        fetchNotes()
      } catch (error) {
        console.error("Error eliminando nota:", error)
      }
    }
  }

  return (
    <div className="container">
      <h1>Mis Notas 📝</h1>

      <div className="card form-card">
        <h2>Crear Nota</h2>
        <form onSubmit={handleCreate}>
          <input
            type="text"
            placeholder="Título"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            placeholder="Contenido"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
          <button type="submit">Guardar Nota</button>
        </form>
      </div>

      <div className="filters">
        <button onClick={() => setShowArchived(!showArchived)}>
          {showArchived ? "⬅ Volver a Notas Activas" : "📂 Ver Notas Archivadas"}
        </button>
      </div>

      <div className="notes-grid">
        {notes.length === 0 && <p>No hay notas por aquí...</p>}
        
        {notes.map((note) => (
          <div key={note.id} className="card note-card">
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <div className="actions">
              <button onClick={() => toggleArchive(note)}>
                {note.is_archived ? "Desarchivar" : "Archivar"}
              </button>
              <button className="delete-btn" onClick={() => handleDelete(note.id)}>
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App