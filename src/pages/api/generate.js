// src/pages/api/generate.js
// TODO: conectar con Anthropic SDK cuando tengas la API Key

export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  return res.status(501).json({ message: 'Pendiente de implementación con Anthropic SDK' })
}
