// src/pages/settings.js
import { useState } from 'react'
import Layout from '@/components/Layout'
import { Eye, EyeOff, CheckCircle, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Settings() {
  const [showKey,  setShowKey]  = useState(false)
  const [apiKey,   setApiKey]   = useState('')
  const [saved,    setSaved]    = useState(false)

  function handleSave() {
    if (!apiKey.startsWith('sk-')) { toast.error('La clave debe comenzar con "sk-"'); return }
    setSaved(true)
    toast.success('API Key guardada ✓')
  }
  function handleClear() {
    setApiKey(''); setSaved(false)
    toast('API Key eliminada', { icon: 'ℹ️' })
  }

  return (
    <Layout active="settings" activityCount={12}>
      <div className="max-w-2xl space-y-5">

        {/* API Key card */}
        <div className="card p-6">
          <div className="flex items-start justify-between mb-1">
            <h2 className="text-[15px] font-bold text-gray-900">🔑 API Key de Anthropic</h2>
            {saved
              ? <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-bold bg-green-50 text-green-700"><CheckCircle size={12}/>Configurada</span>
              : <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-bold bg-red-50 text-red-600"><AlertCircle size={12}/>No configurada</span>
            }
          </div>
          <p className="text-sm text-gray-500 mb-5 leading-relaxed">
            Necesitas una API Key de Anthropic para generar actividades con IA.
            Obtén una gratis en{' '}
            <a href="https://console.anthropic.com" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline font-medium">
              console.anthropic.com
            </a>
          </p>

          <div className="relative mb-3">
            <input
              type={showKey ? 'text' : 'password'}
              value={apiKey}
              onChange={e => setApiKey(e.target.value)}
              placeholder="sk-ant-api03-..."
              className="input pr-11"
            />
            <button type="button" onClick={() => setShowKey(!showKey)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
              {showKey ? <EyeOff size={16}/> : <Eye size={16}/>}
            </button>
          </div>

          <div className="flex gap-2.5">
            <button onClick={handleSave} className="btn-primary text-sm">💾 Guardar clave</button>
            {saved && (
              <button onClick={handleClear}
                className="btn-ghost text-sm text-red-500 border-red-200 hover:bg-red-50">
                🗑 Eliminar
              </button>
            )}
          </div>
        </div>

        {/* DB info card */}
        <div className="card p-6">
          <h2 className="text-[15px] font-bold text-gray-900 mb-1">🗄️ Base de Datos</h2>
          <p className="text-sm text-gray-500 mb-4 leading-relaxed">
            Actualmente la app guarda tus actividades en el navegador (localStorage).
            Puedes conectar Firebase para tener almacenamiento en la nube y sincronización entre dispositivos.
          </p>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label:'Navegador',  icon:'💾', status:'Activo',         bg:'#f0fdf4', fg:'#15803d', statusBg:'#dcfce7' },
              { label:'Firebase',   icon:'🔥', status:'Por configurar', bg:'#fff7ed', fg:'#b45309', statusBg:'#fef3c7' },
              { label:'PostgreSQL', icon:'🐘', status:'Por configurar', bg:'#eff6ff', fg:'#1d4ed8', statusBg:'#dbeafe' },
            ].map(({ label, icon, status, bg, fg, statusBg }) => (
              <div key={label} className="rounded-xl p-4 border border-gray-100" style={{ background: bg }}>
                <div className="text-2xl mb-2">{icon}</div>
                <p className="text-sm font-bold mb-1.5" style={{ color: fg }}>{label}</p>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full" style={{ background: statusBg, color: fg }}>
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* About card */}
        <div className="card p-6">
          <h2 className="text-[15px] font-bold text-gray-900 mb-1">📋 Acerca de EduGenAI</h2>
          <p className="text-sm text-gray-500 mb-4 leading-relaxed">
            Plataforma para docentes que genera actividades educativas de alta calidad con Inteligencia Artificial.
            Genera cuestionarios, mapas mentales, ensayos, estudios de caso y ejercicios prácticos en segundos.
          </p>
          <div className="flex flex-wrap gap-2">
            {['Next.js 15','React 19','Tailwind CSS','Claude AI','localStorage','PDF & DOC'].map(tag => (
              <span key={tag} className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full text-[12px] font-semibold">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  )
}
