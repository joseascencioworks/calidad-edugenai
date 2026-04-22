// src/pages/dashboard.js
import { useRouter } from 'next/router'
import Layout from '@/components/Layout'
import ActivityCard from '@/components/ActivityCard'

const MOCK_ACTIVITIES = [
  { id:'1', title:'Cuestionario: Sistema Solar y Planetas', type:'Cuestionario', subject:'Ciencias', level:'Primaria (4°–6°)', diff:'Intermedio', createdAt:'2025-04-10T10:00:00Z', content:'' },
  { id:'2', title:'Mapa Mental: La Revolución Mexicana', type:'Mapa Mental', subject:'Historia', level:'Secundaria', diff:'Básico', createdAt:'2025-04-09T14:30:00Z', content:'' },
  { id:'3', title:'Ensayo: Cambio Climático y sus Consecuencias', type:'Ensayo', subject:'Ciencias', level:'Preparatoria', diff:'Avanzado', createdAt:'2025-04-08T09:15:00Z', content:'' },
  { id:'4', title:'Ejercicios: Fracciones y Decimales', type:'Ejercicios', subject:'Matemáticas', level:'Primaria (4°–6°)', diff:'Intermedio', createdAt:'2025-04-07T11:00:00Z', content:'' },
  { id:'5', title:'Caso de Estudio: Ecosistemas Acuáticos', type:'Caso', subject:'Biología', level:'Secundaria', diff:'Avanzado', createdAt:'2025-04-06T16:00:00Z', content:'' },
  { id:'6', title:'Cuestionario: Verbos Irregulares en Inglés', type:'Cuestionario', subject:'Inglés', level:'Secundaria', diff:'Básico', createdAt:'2025-04-05T08:00:00Z', content:'' },
]

const STATS = [
  { label:'Total actividades', value:12, emoji:'📄', bg:'#eff6ff', fg:'#1d4ed8' },
  { label:'Cuestionarios',     value:5,  emoji:'✅', bg:'#f0fdf4', fg:'#15803d' },
  { label:'Ensayos & Ejerc.',  value:4,  emoji:'✍️', bg:'#fdf4ff', fg:'#7e22ce' },
  { label:'Mapas & Casos',     value:3,  emoji:'🗺️', bg:'#fff7ed', fg:'#b45309' },
]

export default function Dashboard() {
  const router = useRouter()

  return (
    <Layout active="dashboard" activityCount={12}>

      {/* Welcome Banner */}
      <div className="rounded-2xl p-8 mb-6 relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #312e81 60%, #1e1b4b 100%)' }}>
        {/* Glow */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 80% at 80% 50%, rgba(124,58,237,.3) 0, transparent 60%), radial-gradient(ellipse 40% 60% at 10% 80%, rgba(8,145,178,.2) 0, transparent 50%)' }} />
        <div className="relative">
          <p className="text-blue-300 text-sm font-medium mb-1">¡Buenos días! 👋</p>
          <h1 className="text-3xl font-bold text-white mb-1.5 tracking-tight">
            Hola, <span className="text-blue-300">María</span>
          </h1>
          <p className="text-blue-200 text-sm">Crea actividades educativas increíbles con el poder de la IA</p>
        </div>
        <button
          onClick={() => router.push('/generator')}
          className="relative flex items-center gap-2.5 font-semibold text-sm px-5 py-3.5 rounded-xl flex-shrink-0 transition-all
            hover:-translate-y-0.5"
          style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', backdropFilter: 'blur(8px)' }}>
          ✨ Nueva Actividad con IA
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {STATS.map(({ label, value, emoji, bg, fg }) => (
          <div key={label} className="card p-5 hover:-translate-y-0.5 hover:shadow-md transition-all cursor-default">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg mb-3" style={{ background: bg }}>
              {emoji}
            </div>
            <div className="text-3xl font-extrabold text-gray-900 leading-none mb-1" style={{ letterSpacing: '-0.03em' }}>
              {value}
            </div>
            <div className="text-[12px] text-gray-400 font-medium">{label}</div>
          </div>
        ))}
      </div>

      {/* Recent Activities */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[15px] font-bold text-gray-900">Actividades Recientes</h2>
        <button onClick={() => router.push('/activities')}
          className="text-sm font-semibold text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors">
          Ver todas →
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {MOCK_ACTIVITIES.map(act => (
          <ActivityCard key={act.id} activity={act} onDelete={() => {}} />
        ))}
      </div>
    </Layout>
  )
}
