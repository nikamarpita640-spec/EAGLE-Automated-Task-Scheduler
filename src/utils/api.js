const BASE = '/api'

const headers = (token) => ({
  'Content-Type': 'application/json',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
})

// ── Auth ──────────────────────────────────────────────────────────────────────
export const apiSignup = async (name, email, password) => {
  const res = await fetch(`${BASE}/auth/signup`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ name, email, password }),
  })
  return res.json()
}

export const apiLogin = async (email, password) => {
  const res = await fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ email, password }),
  })
  return res.json()
}

// ── Tasks ─────────────────────────────────────────────────────────────────────
export const apiGetTasks = async (token, weekKey) => {
  const res = await fetch(`${BASE}/tasks?week=${weekKey}`, { headers: headers(token) })
  return res.json()
}

export const apiSaveTasks = async (token, weekKey, tasks) => {
  const res = await fetch(`${BASE}/tasks`, {
    method: 'POST',
    headers: headers(token),
    body: JSON.stringify({ weekKey, tasks }),
  })
  return res.json()
}

export const apiUpdateTask = async (token, taskId, updates) => {
  const res = await fetch(`${BASE}/tasks/${taskId}`, {
    method: 'PATCH',
    headers: headers(token),
    body: JSON.stringify(updates),
  })
  return res.json()
}

// ── Weekly Summary ────────────────────────────────────────────────────────────
export const apiGetWeeklySummary = async (token, weekKey) => {
  const res = await fetch(`${BASE}/summary/${weekKey}`, { headers: headers(token) })
  return res.json()
}

export const apiSaveWeeklySummary = async (token, weekKey, summaryData) => {
  const res = await fetch(`${BASE}/summary`, {
    method: 'POST',
    headers: headers(token),
    body: JSON.stringify({ weekKey, ...summaryData }),
  })
  return res.json()
}

// ── Settings ──────────────────────────────────────────────────────────────────
export const apiSaveSettings = async (token, settings) => {
  const res = await fetch(`${BASE}/settings`, {
    method: 'POST',
    headers: headers(token),
    body: JSON.stringify(settings),
  })
  return res.json()
}

export const apiGetSettings = async (token) => {
  const res = await fetch(`${BASE}/settings`, { headers: headers(token) })
  return res.json()
}
