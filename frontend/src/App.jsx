import { useState, useEffect } from 'react'
import api from './api'
import './App.css'

function App() {
  const [notes, setNotes] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [tags, setTags] = useState([])   
  const [currentTag, setCurrentTag] = useState('') 
  
  const [showArchived, setShowArchived] = useState(false)
  const [categoryFilter, setCategoryFilter] = useState('')

  useEffect(() => {
    fetchNotes()
  }, [showArchived, categoryFilter]) 

  const fetchNotes = async () => {
    try {
      let url = `/notes/?archived=${showArchived}`
      if (categoryFilter) {
        url += `&category=${categoryFilter}`
      }
      const response = await api.get(url)
      setNotes(response.data)
    } catch (error) {
      console.error("Error cargando notas:", error)
    }
  }

  const handleAddTag = (e) => {
    e.preventDefault()
    if (currentTag && !tags.includes(currentTag)) {
      setTags([...tags, currentTag])
      setCurrentTag('')
    }
  }

  const removeTag = (tagToRemove) => {
    setTags(tags.filter(t => t !== tagToRemove))
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      await api.post('/notes/', { 
        title, 
        content, 
        categories: tags
      })
      setTitle('')
      setContent('')
      setTags([])
      fetchNotes()
    } catch (error) {
      console.error("Error creando nota:", error)
    }
  }

  const toggleArchive = async (note) => {
    try {
      await api.patch(`/notes/${note.id}`, { is_archived: !note.is_archived })
      fetchNotes()
    } catch (error) { console.error(error) }
  }

  const handleDelete = async (id) => {
    if (window.confirm("¿Eliminar?")) {
      try {
        await api.delete(`/notes/${id}`)
        fetchNotes()
      } catch (error) { console.error(error) }
    }
  }

  return (
    <div className="container">
      <h1>Mis Notas 📝</h1>

      <div className="card form-card">
        <h2>Nueva Nota</h2>
        <form onSubmit={handleCreate}>
          <input
            className="input-title"
            type="text" placeholder="Título"
            value={title} onChange={(e) => setTitle(e.target.value)} required
          />
          <textarea
            placeholder="Contenido..."
            value={content} onChange={(e) => setContent(e.target.value)} required
          />
          
          <div className="tag-input-area">
            <input 
              type="text" placeholder="Añadir etiqueta (Enter)"
              value={currentTag}
              onChange={(e) => setCurrentTag(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddTag(e)}
            />
            <button type="button" onClick={handleAddTag} className="small-btn">Add</button>
          </div>
          <div className="tags-list">
            {tags.map(tag => (
              <span key={tag} className="tag-pill" onClick={() => removeTag(tag)}>
                {tag} ✖
              </span>
            ))}
          </div>

          <button type="submit" className="save-btn">Guardar Nota</button>
        </form>
      </div>

      <div className="filters-bar">
        <button onClick={() => setShowArchived(!showArchived)} className={showArchived ? 'active' : ''}>
          {showArchived ? "⬅ Ver Activas" : "📂 Ver Archivadas"}
        </button>
        
        <input 
          type="text" 
          placeholder="🔍 Filtrar por categoría..." 
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        />
      </div>

      {/* --- LISTA --- */}
      <div className="notes-grid">
        {notes.length === 0 && <p style={{color: '#888'}}>No se encontraron notas.</p>}
        
        {notes.map((note) => (
          <div key={note.id} className="card note-card">
            <div className="note-header">
              <h3>{note.title}</h3>
              <div className="note-tags">
                {note.categories.map(cat => (
                  <span key={cat.id} className="tag-badge">#{cat.name}</span>
                ))}
              </div>
            </div>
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