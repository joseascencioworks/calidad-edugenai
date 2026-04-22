// src/components/ActivityCard.jsx
import { useState } from 'react'
import { FileText, Trash2, Eye, Download } from 'lucide-react'

const COLORS = {
  'Cuestionario': { bg:'#eff6ff', fg:'#2563eb' },
  'Mapa Mental':  { bg:'#f0fdf4', fg:'#059669' },
  'Ensayo':       { bg:'#fdf4ff', fg:'#7c3aed' },
  'Caso':         { bg:'#fff7ed', fg:'#d97706' },
  'Ejercicios':   { bg:'#fff1f2', fg:'#dc2626' },
}
const EMOJI = { 'Cuestionario':'📝','Mapa Mental':'🗺️','Ensayo':'✍️','Caso':'🔍','Ejercicios':'🧮' }

function fmtDate(d) {
  return new Date(d).toLocaleDateString('es-MX', { day:'2-digit', month:'short', year:'numeric' })
}

const MOCK_CONTENT = `# Cuestionario: Sistema Solar y sus Planetas

## 🎯 Objetivos de Aprendizaje

- Identificar los planetas del sistema solar y sus características principales
- Distinguir entre planetas rocosos y gaseosos
- Comprender la posición relativa de cada planeta respecto al Sol

## 📋 Instrucciones para el Estudiante

Lee cada pregunta cuidadosamente y selecciona la respuesta correcta. Tienes 20 minutos para completar el cuestionario.

## 📝 Actividad

**1.** ¿Cuál es el planeta más grande del sistema solar?

a) Saturno
b) Urano
c) **Júpiter ✓**
d) Neptuno

**2.** ¿Cuántos planetas tiene nuestro sistema solar?

a) 7
b) **8 ✓**
c) 9
d) 10

**3.** ¿Qué planeta es conocido por sus anillos?

a) Júpiter
b) Urano
c) Neptuno
d) **Saturno ✓**

## ✅ Evaluación

| Criterio | Puntos |
|----------|--------|
| Respuestas correctas (×2) | 20 pts |
| Participación | 5 pts |
| **Total** | **25 pts** |`

export default function ActivityCard({ activity: act, onDelete }) {
  const [open, setOpen] = useState(false)
  const tc = COLORS[act.type] || { bg:'#f3f4f6', fg:'#374151' }
  const content = act.content || MOCK_CONTENT

  return (
    <>
      <div className="card overflow-hidden hover:-translate-y-0.5 hover:shadow-md hover:border-blue-100 transition-all group">
        {/* Top */}
        <div className="px-4 pt-4 pb-3 border-b border-gray-50 flex items-center justify-between">
          <span className="badge" style={{ background:tc.bg, color:tc.fg }}>
            {EMOJI[act.type] ?? '📄'} {act.type}
          </span>
        </div>

        {/* Body */}
        <div className="px-4 py-3 cursor-pointer" onClick={() => setOpen(true)}>
          <h3 className="text-[14px] font-bold text-gray-900 leading-snug line-clamp-2 mb-3 group-hover:text-blue-700 transition-colors">
            {act.title}
          </h3>
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-[12px] text-gray-400">
            <span>📚 {act.subject}</span>
            <span>🎓 {act.level}</span>
            <span>🕐 {fmtDate(act.createdAt)}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
          <span className="text-[12px] text-gray-400 font-medium">{act.diff}</span>
          <div className="flex gap-1.5">
            <button onClick={() => setOpen(true)} title="Ver actividad"
              className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all">
              <Eye size={13} />
            </button>
            <button title="Exportar DOC"
              className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all">
              <FileText size={13} />
            </button>
            <button title="Exportar PDF"
              className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-purple-50 hover:text-purple-600 hover:border-purple-200 transition-all">
              <Download size={13} />
            </button>
            <button onClick={() => onDelete(act.id)} title="Eliminar"
              className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-all">
              <Trash2 size={13} />
            </button>
          </div>
        </div>
      </div>

      {/* ── MODAL ── */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-5"
          style={{ background:'rgba(13,17,23,.6)', backdropFilter:'blur(5px)' }}
          onClick={e => { if (e.target === e.currentTarget) setOpen(false) }}>
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[88vh] flex flex-col shadow-2xl"
            style={{ animation:'scaleIn .25s cubic-bezier(.22,1,.36,1) both' }}>

            {/* Header */}
            <div className="flex items-start justify-between px-6 py-4 border-b border-gray-100 flex-shrink-0 gap-4">
              <div>
                <h2 className="text-base font-bold text-gray-900 leading-snug mb-2">{act.title}</h2>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { label:act.type,    ...tc },
                    { label:act.subject, bg:'#eff6ff', fg:'#2563eb' },
                    { label:act.level,   bg:'#f0fdf4', fg:'#059669' },
                    { label:act.diff,    bg:'#fdf4ff', fg:'#7c3aed' },
                  ].map(({ label, bg, fg }) => (
                    <span key={label} className="badge" style={{ background:bg, color:fg }}>{label}</span>
                  ))}
                </div>
              </div>
              <button onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors flex-shrink-0 text-lg leading-none">
                ×
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-6 py-4 activity-content"
              dangerouslySetInnerHTML={{ __html: mdToHtml(content) }} />

            {/* Footer */}
            <div className="px-6 py-3.5 border-t border-gray-100 flex gap-2 justify-end flex-shrink-0">
              <button className="btn-ghost text-xs gap-1.5"><FileText size={14}/> Exportar DOC</button>
              <button className="btn-ghost text-xs gap-1.5"><Download size={14}/> Exportar PDF</button>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes scaleIn { from { opacity:0; transform:scale(.96) } to { opacity:1; transform:none } }
      `}</style>
    </>
  )
}

// Mini markdown renderer
function mdToHtml(md) {
  if (!md) return ''
  return md
    .replace(/&(?![a-z#\d]+;)/g, '&amp;')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm,  '<h2>$1</h2>')
    .replace(/^# (.+)$/gm,   '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g,     '<em>$1</em>')
    .replace(/^---$/gm,        '<hr/>')
    .replace(/^> (.+)$/gm,     '<blockquote>$1</blockquote>')
    .replace(/(\|.+\|\n?)+/g, t => {
      const rows = t.trim().split('\n')
      let out = '<table>'
      rows.forEach((r, i) => {
        if (/^\|[-| :]+\|$/.test(r.trim())) return
        const cells = r.split('|').filter((_, j, a) => j > 0 && j < a.length - 1)
        const tag   = i === 0 ? 'th' : 'td'
        out += '<tr>' + cells.map(c => `<${tag}>${c.trim()}</${tag}>`).join('') + '</tr>'
      })
      return out + '</table>'
    })
    .replace(/^[-*] (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.+<\/li>\n?)+/g, m => '<ul>' + m + '</ul>')
    .replace(/^(\d+)\. (.+)$/gm, '<li>$2</li>')
    .split('\n\n').map(b => {
      b = b.trim(); if (!b) return ''
      if (/^<(h[1-6]|ul|ol|table|blockquote|hr)/.test(b)) return b
      return '<p>' + b.replace(/\n/g, ' ') + '</p>'
    }).join('\n')
}
