import React, { useState } from 'react'
import Layout from '@/components/Layout'

export default function Generator() {
  const [subject, setSubject] = useState('Matemáticas')
  const [custom, setCustom] = useState('')
  const [topic, setTopic] = useState('')
  const [result, setResult] = useState(null)

  function handleGenerate() {
    if (!topic.trim()) return

    setTimeout(() => {
      setResult({
        title: 'Cuestionario generado',
        content: 'Objetivos de Aprendizaje'
      })
    }, 500)
  }

  function handleKeyDown(e) {
    if (e.ctrlKey && e.key === 'Enter') {
      handleGenerate()
    }
  }

  return (
    <Layout>
      <div onKeyDown={handleKeyDown} tabIndex={0}>
        
        <button onClick={() => setSubject('Otra')}>Otra</button>

        {subject === 'Otra' && (
          <input
            placeholder="Especifica la materia"
            value={custom}
            onChange={e => setCustom(e.target.value)}
          />
        )}

        <input
          placeholder="Ecuaciones de segundo grado"
          value={topic}
          onChange={e => setTopic(e.target.value)}
        />

        <button onClick={handleGenerate}>
          Generar con IA
        </button>

        {result && (
          <div>
            <h1>{result.title}</h1>
            <p>{result.content}</p>
          </div>
        )}
      </div>
    </Layout>
  )
}