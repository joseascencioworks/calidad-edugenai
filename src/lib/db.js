// src/lib/db.js
// Adapter pattern: swap these 6 functions for Firebase equivalents later.

const ACTS_KEY  = (uid) => `edugenai_acts_${uid}`
const SESSION_KEY = 'edugenai_session'

// ── Activities ───────────────────────────────────────────────────────
export function getActivities(userId) {
  if (typeof window === 'undefined') return []
  try { return JSON.parse(localStorage.getItem(ACTS_KEY(userId)) || '[]') }
  catch { return [] }
}

export function saveActivity(userId, activity) {
  const list = getActivities(userId)
  list.unshift(activity)
  localStorage.setItem(ACTS_KEY(userId), JSON.stringify(list))
  return activity
}

export function deleteActivity(userId, id) {
  const list = getActivities(userId).filter((a) => a.id !== id)
  localStorage.setItem(ACTS_KEY(userId), JSON.stringify(list))
}

// ── Session ──────────────────────────────────────────────────────────
export function getSession() {
  if (typeof window === 'undefined') return null
  try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null') }
  catch { return null }
}

export function setSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user))
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY)
}
