import React, { useState } from 'react'
import Layout from '@/components/Layout'
import ActivityCard from '@/components/ActivityCard'

const ALL_ACTIVITIES = [
  { id:'1', title:'Cuestionario: Sistema Solar y Planetas', type:'Cuestionario', subject:'Ciencias', level:'Primaria (4°–6°)', diff:'Intermedio', createdAt:'2025-04-10T10:00:00Z', content:'' },
  { id:'2', title:'Mapa Mental: La Revolución Mexicana', type:'Mapa Mental', subject:'Historia', level:'Secundaria', diff:'Básico', createdAt:'2025-04-09T14:30:00Z', content:'' },
]

const FILTERS = [
  { label:'Todas', value:'all' },
  { label:'📝 Cuest.', value:'Cuestionario' },
]

export default function Activities() {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [acts, setActs] = useState(ALL_ACTIVITIES)

  const shown = acts.filter(a => {
    const matchFilter = filter === 'all' || a.type === filter
    const matchSearch = !search || a.title.toLowerCase().includes(search.toLowerCase())
    return matchFilter && matchSearch
  })

  function handleDelete(id) {
    if (confirm('¿Eliminar actividad?')) {
      setActs(prev => prev.filter(a => a.id !== id))
    }
  }

  return (
    <Layout active="activities" activityCount={acts.length}>
      <input
        placeholder="Buscar actividades lista"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {FILTERS.map(f => (
        <button key={f.value} onClick={() => setFilter(f.value)}>
          {f.label}
        </button>
      ))}

      {shown.length === 0 ? (
        <p>Sin resultados</p>
      ) : (
        shown.map(act => (
          <ActivityCard key={act.id} activity={act} onDelete={handleDelete} />
        ))
      )}
    </Layout>
  )
}