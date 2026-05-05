import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import LandingAnimation from '../components/LandingAnimation'
import Header           from '../components/Header'
import Charts           from '../components/Charts'
import EagleAssistant   from '../components/EagleAssistant'
import RemindersPanel   from '../components/RemindersPanel'
import WeeklyPlanner    from '../components/WeeklyPlanner'
import CustomizeModal   from '../components/CustomizeModal'
import WeeklySummaryModal from '../components/WeeklySummaryModal'
import { useLocalStorage }  from '../hooks/useLocalStorage'
import { INITIAL_TASKS, THEMES } from '../utils/constants'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// Get Monday of current week as YYYY-MM-DD string
function getWeekKey() {
  const d = new Date()
  const day = d.getDay()
  const diff = d.getDate() - day + (day === 0 ? -6 : 1)
  const mon = new Date(d.setDate(diff))
  return mon.toISOString().split('T')[0]
}

export default function Dashboard() {
  const navigate  = useNavigate()
  const user      = JSON.parse(localStorage.getItem('eagle-user') || '{}')
  const token     = localStorage.getItem('eagle-token')

  const [showLanding,   setShowLanding]   = useState(true)
  const [customizeOpen, setCustomizeOpen] = useState(false)
  const [summaryOpen,   setSummaryOpen]   = useState(false)
  const [summaryData,   setSummaryData]   = useState(null)

  // week key tracks which calendar week we're on
  const [weekKey, setWeekKey] = useLocalStorage('eagle-week-key', getWeekKey())

  // tasks stored per-week: { '2024-04-22': { Mon:[...], ... } }
  const [allWeeksTasks, setAllWeeksTasks] = useLocalStorage('eagle-all-weeks', {})
  const currentWeekTasks = allWeeksTasks[weekKey] || INITIAL_TASKS

  const setCurrentTasks = (updater) => {
    setAllWeeksTasks(prev => ({
      ...prev,
      [weekKey]: typeof updater === 'function' ? updater(prev[weekKey] || INITIAL_TASKS) : updater
    }))
  }

  const [settings, setSettings] = useLocalStorage('eagle-settings', {
    themeName: 'Warm Sunset', font: 'Inter', darkMode: false,
  })
  const theme = THEMES[settings.themeName] || THEMES['Warm Sunset']

  // Check if week rolled over
  useEffect(() => {
    const currentKey = getWeekKey()
    if (weekKey !== currentKey) {
      // New week! Trigger summary of old week, then reset
      const oldTasks = allWeeksTasks[weekKey]
      if (oldTasks) generateWeeklySummary(oldTasks, weekKey)
      setWeekKey(currentKey)
    }
  }, [])

  // Check every hour if day changed
  useEffect(() => {
    const interval = setInterval(() => {
      const currentKey = getWeekKey()
      if (weekKey !== currentKey) {
        const oldTasks = allWeeksTasks[weekKey]
        if (oldTasks) generateWeeklySummary(oldTasks, weekKey)
        setWeekKey(currentKey)
      }
    }, 1000 * 60 * 60) // every hour
    return () => clearInterval(interval)
  }, [weekKey, allWeeksTasks])

  // Apply dark mode + font
  useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.darkMode)
    document.body.style.fontFamily = `${settings.font}, sans-serif`
    document.body.style.backgroundColor = settings.darkMode ? '#111827' : theme.bg
  }, [settings.darkMode, settings.font, theme.bg])

  // Generate weekly summary via Groq
  const generateWeeklySummary = async (tasks, wk) => {
    const key = localStorage.getItem('eagle-groq-key') || import.meta.env.VITE_GROQ_API_KEY
    if (!key || !key.startsWith('gsk_')) return

    const allTasks = Object.entries(tasks).flatMap(([day, ts]) =>
      ts.map(t => `${day}: ${t.name} — ${t.done ? 'Done' : 'Not done'}${t.timeSpent ? ` (${t.timeSpent}h)` : ''}`)
    ).join('\n')

    try {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${key}` },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          messages: [{
            role: 'system',
            content: 'You are Eagle, a productivity coach. Analyze this week\'s task data and give a brief weekly summary. Include: what went well, what needs improvement, and 2-3 specific suggestions for next week. Be warm and encouraging. Format nicely with emojis.'
          }, {
            role: 'user',
            content: `Week of ${wk}:\n${allTasks}`
          }],
          max_tokens: 400,
        })
      })
      const data = await res.json()
      const summary = data?.choices?.[0]?.message?.content
      if (summary) {
        setSummaryData({ week: wk, text: summary, tasks })
        setSummaryOpen(true)
      }
    } catch (e) { console.error('Summary error:', e) }
  }

  // Sync tasks to backend if logged in
  const syncToBackend = useCallback(async (tasks) => {
    if (!token) return
    try {
      await axios.post(`${API}/tasks/sync`, { weekKey, tasks }, {
        headers: { Authorization: `Bearer ${token}` }
      })
    } catch (e) { /* silent fail */ }
  }, [token, weekKey])

  const handleTaskUpdate = (updater) => {
    setCurrentTasks(updater)
  }

  const handleSaveSettings = (newSettings) => {
    setSettings(newSettings)
    setCustomizeOpen(false)
  }

  const handleScheduleGenerated = (newTasks) => {
    setCurrentTasks(newTasks)
  }

  const logout = () => {
    localStorage.removeItem('eagle-token')
    localStorage.removeItem('eagle-user')
    navigate('/login')
  }

  if (showLanding) {
    return <LandingAnimation onComplete={() => setShowLanding(false)} />
  }

  return (
    <div className="min-h-screen transition-colors duration-300"
      style={{ backgroundColor: settings.darkMode ? '#111827' : theme.bg, fontFamily: `${settings.font}, sans-serif` }}>
      <Header
        theme={theme}
        user={user}
        onOpenCustomize={() => setCustomizeOpen(true)}
        onLogout={logout}
        weekKey={weekKey}
      />
      <Charts tasks={currentWeekTasks} theme={theme} />
      <div className="px-8 pb-10 grid grid-cols-4 gap-6">
        <div className="col-span-1 flex flex-col gap-5">
          <EagleAssistant theme={theme} onScheduleGenerated={handleScheduleGenerated} />
          <RemindersPanel theme={theme} tasks={currentWeekTasks} />
        </div>
        <div className="col-span-3">
          <WeeklyPlanner
            tasks={currentWeekTasks}
            setTasks={handleTaskUpdate}
            theme={theme}
            weekKey={weekKey}
            onShowSummary={() => generateWeeklySummary(currentWeekTasks, weekKey)}
          />
        </div>
      </div>
      <CustomizeModal
        isOpen={customizeOpen}
        onClose={() => setCustomizeOpen(false)}
        settings={settings}
        onSave={handleSaveSettings}
      />
      {summaryOpen && summaryData && (
        <WeeklySummaryModal
          data={summaryData}
          theme={theme}
          onClose={() => setSummaryOpen(false)}
        />
      )}
    </div>
  )
}
