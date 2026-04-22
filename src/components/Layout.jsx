// src/components/Layout.jsx
import Link from 'next/link'
import { useRouter } from 'next/router'
import { LayoutDashboard, Sparkles, FileText, LogOut, Search, Plus } from 'lucide-react'

const NAV = [
  { href: '/dashboard',  label: 'Inicio',          icon: LayoutDashboard, key: 'dashboard'  },
  { href: '/generator',  label: 'Generar',          icon: Sparkles,        key: 'generator'  },
  { href: '/activities', label: 'Mis Actividades',  icon: FileText,        key: 'activities' },
]

// Datos mock para el sidebar
const MOCK_USER = { name: 'María González', email: 'maria@escuela.edu.mx' }

export default function Layout({ children, active, activityCount = 0 }) {
  const router = useRouter()

  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* ── SIDEBAR ── */}
      <aside className="fixed top-0 left-0 h-full w-60 bg-white border-r border-gray-100 flex flex-col z-50"
        style={{ boxShadow: '2px 0 20px rgba(0,0,0,0.04)' }}>

        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-[22px] border-b border-gray-100">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg shadow-md flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}>
            📚
          </div>
          <span className="font-bold text-[1.15rem] text-gray-900 tracking-tight">
            Edu<span className="text-blue-600">Gen</span>AI
          </span>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-gray-400 px-3 mb-2">Principal</p>
          {NAV.map(({ href, label, icon: Icon, key }) => {
            const isActive = active === key
            return (
              <Link key={key} href={href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
                  ${isActive
                    ? 'bg-blue-50 text-blue-600 font-semibold'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
                <Icon size={17} className="flex-shrink-0" />
                <span className="flex-1">{label}</span>
                {key === 'activities' && activityCount > 0 && (
                  <span className="min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-bold flex items-center justify-center text-white bg-blue-600">
                    {activityCount}
                  </span>
                )}
              </Link>
            )
          })}

          <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-gray-400 px-3 mb-2 mt-5">Configuración</p>
          <Link href="/settings"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
              ${active === 'settings' ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
            <span className="text-base">⚙️</span>
            Configuración
          </Link>
        </nav>

        {/* User */}
        <div className="px-4 py-3.5 border-t border-gray-100 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}>
            {MOCK_USER.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-semibold text-gray-900 truncate">{MOCK_USER.name}</p>
            <p className="text-[11px] text-gray-400">Profesor(a)</p>
          </div>
          <button onClick={() => router.push('/login')} title="Cerrar sesión"
            className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors">
            <LogOut size={14} />
          </button>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <div className="flex-1 flex flex-col ml-60">

        {/* Topbar */}
        <header className="h-[60px] bg-white border-b border-gray-100 flex items-center gap-4 px-7 sticky top-0 z-40">
          <h1 className="flex-1 text-[15px] font-bold text-gray-900">
            {NAV.find(n => n.key === active)?.label ?? 'EduGenAI'}
          </h1>

          {/* Search */}
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">
            <Search size={14} className="text-gray-400 flex-shrink-0" />
            <input
              type="text"
              placeholder="Buscar actividades..."
              className="bg-transparent text-[13px] text-gray-700 outline-none w-44 placeholder-gray-400"
            />
          </div>

          {/* New button */}
          <button onClick={() => router.push('/generator')}
            className="w-9 h-9 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-500
              hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-colors"
            title="Nueva actividad">
            <Plus size={17} />
          </button>
        </header>

        {/* Page content */}
        <main className="flex-1 p-7">
          {children}
        </main>
      </div>
    </div>
  )
}
