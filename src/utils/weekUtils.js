export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

// Returns "2026-W17" style key for any date
export function getWeekKey(date = new Date()) {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7))
  const week1 = new Date(d.getFullYear(), 0, 4)
  const weekNum = 1 + Math.round(((d - week1) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) / 7)
  return `${d.getFullYear()}-W${String(weekNum).padStart(2, '0')}`
}

// Returns today's day abbreviation e.g. "Mon"
export function getTodayKey() {
  return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][new Date().getDay()]
}

// Returns true if the given weekKey is the current week
export function isCurrentWeek(weekKey) {
  return weekKey === getWeekKey()
}

// Returns true if given weekKey is in the past
export function isPastWeek(weekKey) {
  const current = getWeekKey()
  return weekKey < current
}

// Human readable week label e.g. "Apr 21 – Apr 27, 2026"
export function weekLabel(weekKey) {
  // Parse year and week number
  const [year, w] = weekKey.split('-W').map(Number)
  const jan4 = new Date(year, 0, 4)
  const monday = new Date(jan4)
  monday.setDate(jan4.getDate() - ((jan4.getDay() + 6) % 7) + (w - 1) * 7)
  const sunday = new Date(monday)
  sunday.setDate(monday.getDate() + 6)
  const fmt = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  return `${fmt(monday)} – ${fmt(sunday)}, ${year}`
}

// Empty week tasks template
export function emptyWeek() {
  return Object.fromEntries(DAYS.map(d => [d, []]))
}

// Calculate completion stats for a week
export function weekStats(tasks) {
  const all  = Object.values(tasks).flat()
  const done = all.filter(t => t.done)
  const totalHours = all.reduce((acc, t) => acc + (t.hoursSpent || 0), 0)
  const doneHours  = done.reduce((acc, t) => acc + (t.hoursSpent || 0), 0)

  const byCategory = {}
  all.forEach(t => {
    if (!byCategory[t.category]) byCategory[t.category] = { total: 0, done: 0, hours: 0 }
    byCategory[t.category].total++
    if (t.done) byCategory[t.category].done++
    byCategory[t.category].hours += (t.hoursSpent || 0)
  })

  const byDay = {}
  Object.entries(tasks).forEach(([day, dayTasks]) => {
    byDay[day] = { total: dayTasks.length, done: dayTasks.filter(t => t.done).length }
  })

  return {
    totalTasks: all.length,
    doneTasks: done.length,
    pct: all.length > 0 ? Math.round((done.length / all.length) * 100) : 0,
    totalHours,
    doneHours,
    byCategory,
    byDay,
  }
}
