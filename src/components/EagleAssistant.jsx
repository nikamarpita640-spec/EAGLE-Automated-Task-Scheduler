import React, { useState, useRef, useEffect } from 'react'
import { Send, Sparkles, Calendar, Wifi, WifiOff } from 'lucide-react'

const QUICK = [
  "Plan my week 📅",
  "Motivate me! 🔥",
  "What's my progress?",
  "Tips for focus 🎯",
]

const SYSTEM_PROMPT = `You are Eagle, a smart and warm productivity assistant embedded in the Eagle productivity dashboard.
You help users plan their week, stay motivated, and manage tasks.

When a user wants to plan their week, ask them these questions ONE AT A TIME (never all at once):
1. "What's your main focus or goal for this week? (work project, study topic, personal goal...)"
2. "How's your energy level this week? High ⚡ / Medium 🌤️ / Low 🌙"
3. "Any fixed commitments this week? (meetings, classes, appointments — give me days/times)"
4. "What do you want to explore or learn this week?"
5. "How many hours per day can you dedicate to focused work?"

After collecting all 5 answers, generate a full 7-day schedule in this EXACT JSON format (output ONLY the JSON, nothing else, no markdown, no backticks):
{"type":"schedule","summary":"2-3 sentence summary","tasks":{"Mon":[{"name":"task name","category":"Work"}],"Tue":[],"Wed":[],"Thu":[],"Fri":[],"Sat":[],"Sun":[]}}

Categories must be one of: Work, Study, Exercise, Personal, Social

For non-planning questions, respond helpfully in 2-3 sentences max. Be warm and use occasional emojis.`

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'
const GROQ_MODEL   = 'llama-3.1-8b-instant'  // free, fast, reliable

export default function EagleAssistant({ theme, onScheduleGenerated }) {
  const [messages, setMessages] = useState([{
    id: 1, from: 'bot',
    text: "Hi! I'm Eagle 🦅 powered by Groq AI. I can plan your entire week! Tap \"Plan my week 📅\" to get started!"
  }])
  const [input,           setInput]        = useState('')
  const [loading,         setLoading]      = useState(false)
  const [connected,       setConnected]    = useState(null)
  const [showKeyInput,    setShowKeyInput] = useState(false)
  const [schedulePreview, setSchedulePreview] = useState(null)
  const [savedKey,        setSavedKey]     = useState(
    () => localStorage.getItem('eagle-groq-key') || ''
  )

  // .env key takes priority over saved key
  const envKey      = import.meta.env.VITE_GROQ_API_KEY
  const envKeyValid = envKey && envKey !== 'gsk_PASTE_YOUR_GROQ_KEY_HERE' && envKey.startsWith('gsk_')
  const activeKey   = envKeyValid ? envKey : savedKey

  const historyRef = useRef([])
  const bottomRef  = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const saveApiKey = (key) => {
    const trimmed = key.trim()
    localStorage.setItem('eagle-groq-key', trimmed)
    setSavedKey(trimmed)
    setShowKeyInput(false)
    setMessages(p => [...p, {
      id: Date.now(), from: 'bot',
      text: "✅ Groq API key saved! I'm ready. Try \"Plan my week 📅\""
    }])
  }

  const callGroq = async (userMessage) => {
    const key = activeKey
    if (!key || !key.startsWith('gsk_')) {
      setConnected(false)
      return "⚠️ Please set your Groq API key! Click the ✨ button above. Get a free key at console.groq.com"
    }

    // Build OpenAI-style message history
    const chatHistory = historyRef.current.map(m => ({
      role: m.role,
      content: m.content,
    }))

    const newUserMsg = { role: 'user', content: userMessage }
    historyRef.current.push(newUserMsg)

    try {
      const res = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${key}`,
        },
        body: JSON.stringify({
          model: GROQ_MODEL,
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...chatHistory,
            newUserMsg,
          ],
          max_tokens: 1500,
          temperature: 0.7,
        }),
      })

      // Handle specific error codes
      if (res.status === 401) {
        setConnected(false)
        return "❌ Invalid Groq API key. Click ✨ to update it, or get a new key at console.groq.com"
      }
      if (res.status === 429) {
        setConnected(false)
        return "⏳ Too many requests — wait a moment and try again."
      }
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        setConnected(false)
        return `❌ Error ${res.status}: ${err?.error?.message || 'Something went wrong'}`
      }

      const data  = await res.json()
      const reply = data?.choices?.[0]?.message?.content

      if (!reply) {
        setConnected(false)
        return "❌ No response from Groq. Please try again."
      }

      // Success!
      setConnected(true)
      historyRef.current.push({ role: 'assistant', content: reply })

      // Check if it's a schedule JSON
      try {
        const trimmed   = reply.trim()
        const jsonStart = trimmed.indexOf('{')
        if (jsonStart !== -1) {
          const parsed = JSON.parse(trimmed.slice(jsonStart))
          if (parsed.type === 'schedule') {
            setSchedulePreview(parsed)
            return `__SCHEDULE__${parsed.summary}`
          }
        }
      } catch (_) {}

      return reply

    } catch (e) {
      setConnected(false)
      return `❌ Connection error: ${e.message || 'Check your internet connection.'}`
    }
  }

  const send = async (text) => {
    const msg = (text || input).trim()
    if (!msg || loading) return
    setInput('')
    setMessages(p => [...p, { id: Date.now(), from: 'user', text: msg }])
    setLoading(true)
    const reply      = await callGroq(msg)
    const isSchedule = reply.startsWith('__SCHEDULE__')
    const display    = isSchedule ? reply.replace('__SCHEDULE__', '') : reply
    setMessages(p => [...p, { id: Date.now() + 1, from: 'bot', text: display, isSchedule }])
    setLoading(false)
  }

  const confirmSchedule = () => {
    if (schedulePreview && onScheduleGenerated) {
      onScheduleGenerated(schedulePreview.tasks)
      setSchedulePreview(null)
      setMessages(p => [...p, {
        id: Date.now(), from: 'bot',
        text: "✅ Your week is loaded into the planner! Let's crush it 🦅"
      }])
    }
  }

  return (
    <div className="rounded-3xl shadow-sm p-5 border flex flex-col"
      style={{ borderColor: theme.primary + '22', backgroundColor: 'white' }}>

      {/* ── Header ── */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full flex items-center justify-center"
            style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}>
            <span style={{ fontSize: '13px' }}>🦅</span>
          </div>
          <h2 className="text-base font-semibold text-gray-700">Eagle Assistant</h2>
          {connected === true  && (
            <span className="flex items-center gap-1 text-xs text-green-500 font-medium">
              <Wifi size={11}/> AI Live
            </span>
          )}
          {connected === false && (
            <span className="flex items-center gap-1 text-xs text-red-400 font-medium">
              <WifiOff size={11}/> Offline
            </span>
          )}
        </div>
        <button
          onClick={() => setShowKeyInput(v => !v)}
          title="Set Groq API Key"
          className="w-7 h-7 rounded-full flex items-center justify-center transition-all"
          style={{ background: theme.primary + '15' }}>
          <Sparkles size={13} style={{ color: theme.primary }} />
        </button>
      </div>

      {/* ── API Key Panel ── */}
      {showKeyInput && (
        <div className="mb-3 p-3 rounded-2xl" style={{ background: theme.primary + '10' }}>
          {envKeyValid ? (
            <p className="text-xs text-green-600 font-medium">
              ✅ Groq key loaded from .env file automatically!
            </p>
          ) : (
            <>
              <p className="text-xs text-gray-500 mb-1 font-medium">
                Free Groq API key from{' '}
                <a href="https://console.groq.com" target="_blank" rel="noreferrer"
                  style={{ color: theme.primary }} className="underline font-semibold">
                  console.groq.com
                </a>
                {' '}→ API Keys → Create
              </p>
              <div className="flex gap-2 mt-1.5">
                <input
                  type="password"
                  id="groqKey"
                  defaultValue={savedKey}
                  placeholder="gsk_..."
                  className="flex-1 text-xs px-2.5 py-1.5 rounded-xl border outline-none"
                  style={{ borderColor: theme.primary + '40' }}
                />
                <button
                  onClick={() => {
                    const val = document.getElementById('groqKey').value
                    if (val.trim()) saveApiKey(val)
                  }}
                  className="text-xs px-3 py-1.5 rounded-xl text-white font-medium"
                  style={{ background: theme.primary }}>
                  Save
                </button>
              </div>
              <p className="text-xs text-gray-400 mt-1.5">
                💡 Or add{' '}
                <code className="bg-gray-100 px-1 rounded">VITE_GROQ_API_KEY=gsk_...</code>
                {' '}to your <code className="bg-gray-100 px-1 rounded">.env</code> file
              </p>
            </>
          )}
        </div>
      )}

      {/* ── Messages ── */}
      <div className="overflow-y-auto space-y-2.5 mb-3 scrollbar-thin pr-1"
        style={{ maxHeight: '200px' }}>
        {messages.map((msg) => (
          <div key={msg.id}
            className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`px-3.5 py-2.5 rounded-2xl text-sm max-w-[90%] leading-relaxed ${
                msg.from === 'user' ? 'text-white rounded-br-sm' : 'rounded-bl-sm'
              }`}
              style={msg.from === 'user'
                ? { background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }
                : { background: theme.primary + '10', color: '#374151' }
              }>
              {msg.text}
              {msg.isSchedule && schedulePreview && (
                <button onClick={confirmSchedule}
                  className="mt-2 w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-white text-xs font-semibold"
                  style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}>
                  <Calendar size={13} /> Add to Weekly Planner
                </button>
              )}
            </div>
          </div>
        ))}

        {/* Typing dots */}
        {loading && (
          <div className="flex justify-start">
            <div className="px-3.5 py-3 rounded-2xl rounded-bl-sm flex gap-1"
              style={{ background: theme.primary + '10' }}>
              {[0,1,2].map(i => (
                <div key={i} className="w-2 h-2 rounded-full animate-bounce"
                  style={{ backgroundColor: theme.primary, animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* ── Quick Replies ── */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {QUICK.map(q => (
          <button key={q} onClick={() => send(q)} disabled={loading}
            className="text-xs px-2.5 py-1 rounded-full border transition-all hover:opacity-80 active:scale-95 disabled:opacity-40"
            style={{ borderColor: theme.primary + '55', color: theme.primary, background: theme.primary + '10' }}>
            {q}
          </button>
        ))}
      </div>

      {/* ── Input ── */}
      <div className="flex items-center gap-2 rounded-2xl px-4 py-2"
        style={{ background: theme.primary + '0d' }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !loading && send()}
          placeholder={loading ? 'Eagle is thinking...' : 'Type a message...'}
          disabled={loading}
          className="flex-1 bg-transparent text-sm text-gray-600 outline-none placeholder-gray-400 disabled:opacity-60"
        />
        <button onClick={() => send()} disabled={loading || !input.trim()}
          className="w-8 h-8 rounded-full flex items-center justify-center text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-40"
          style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}>
          <Send size={13} />
        </button>
      </div>
    </div>
  )
}
