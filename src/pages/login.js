// src/pages/login.js
import { useState } from 'react'
import { useRouter } from 'next/router'
import { Eye, EyeOff, Mail, Lock, User } from 'lucide-react'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const router = useRouter()
  const [tab,     setTab]     = useState('login')
  const [showPw,  setShowPw]  = useState(false)
  const [loading, setLoading] = useState(false)
  const [form,    setForm]    = useState({ name: '', email: '', password: '' })

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    // TODO: conectar con lógica de auth
    setTimeout(() => {
      toast.success(tab === 'login' ? '¡Bienvenido!' : '¡Cuenta creada!')
      router.push('/dashboard')
    }, 800)
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
      style={{
        background: '#0b0f1a',
      }}
    >
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #2563eb, transparent)', transform: 'translate(-30%, -30%)' }} />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #7c3aed, transparent)', transform: 'translate(30%, 30%)' }} />
        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="relative z-10 w-full max-w-[420px]">
        {/* Card */}
        <div className="rounded-3xl p-9 shadow-2xl"
          style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.10)' }}>

          {/* Logo */}
          <div className="flex items-center gap-3 mb-7">
            <div className="w-11 h-11 rounded-2xl flex items-center justify-center text-xl shadow-lg"
              style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}>
              📚
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">
              Edu<span className="text-blue-400">Gen</span>AI
            </span>
          </div>

          <h1 className="text-2xl font-bold text-slate-100 mb-1 tracking-tight">
            {tab === 'login' ? 'Bienvenido de vuelta' : 'Crea tu cuenta'}
          </h1>
          <p className="text-slate-400 text-sm mb-7">
            {tab === 'login' ? 'Impulsando tu enseñanza con IA ✨' : 'Únete a EduGenAI hoy'}
          </p>

          {/* Tabs */}
          <div className="flex rounded-xl p-1 mb-6" style={{ background: 'rgba(255,255,255,0.06)' }}>
            {['login', 'register'].map(t => (
              <button key={t} onClick={() => setTab(t)}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all
                  ${tab === t ? 'text-white' : 'text-slate-500 hover:text-slate-300'}`}
                style={tab === t ? { background: 'rgba(255,255,255,0.12)' } : {}}>
                {t === 'login' ? 'Iniciar sesión' : 'Registrarse'}
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {tab === 'register' && (
              <div className="relative">
                <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  value={form.name} onChange={set('name')}
                  placeholder="Nombre completo"
                  className="w-full pl-10 pr-4 py-3 text-sm text-slate-200 rounded-xl outline-none transition-all"
                  style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.10)' }}
                />
              </div>
            )}

            <div className="relative">
              <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="email" value={form.email} onChange={set('email')} required
                placeholder="docente@escuela.edu.mx"
                className="w-full pl-10 pr-4 py-3 text-sm text-slate-200 rounded-xl outline-none transition-all"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.10)' }}
              />
            </div>

            <div className="relative">
              <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type={showPw ? 'text' : 'password'} value={form.password} onChange={set('password')} required
                placeholder="Contraseña"
                className="w-full pl-10 pr-10 py-3 text-sm text-slate-200 rounded-xl outline-none transition-all"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.10)' }}
              />
              <button type="button" onClick={() => setShowPw(!showPw)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors">
                {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-3.5 text-white font-bold rounded-xl text-sm mt-1
                hover:-translate-y-0.5 hover:shadow-xl active:scale-[.98]
                disabled:opacity-60 disabled:cursor-not-allowed transition-all"
              style={{ background: 'linear-gradient(135deg, #2563eb, #4f46e5)', boxShadow: '0 4px 20px rgba(37,99,235,0.35)' }}>
              {loading
                ? <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Cargando…
                  </span>
                : tab === 'login' ? 'Iniciar Sesión' : 'Crear cuenta'}
            </button>
          </form>

          <p className="text-center text-slate-500 text-xs mt-6">
            Al continuar aceptas los términos de uso de EduGenAI
          </p>
        </div>
      </div>
    </div>
  )
}
