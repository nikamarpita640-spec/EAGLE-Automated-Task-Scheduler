import { useState } from 'react'
import { Plus, X, Check, Clock, TrendingUp } from 'lucide-react'
import { DAYS } from '../utils/constants'

export default function WeeklyPlanner({ tasks, setTasks, theme, weekKey, onShowSummary }) {
  const [addingTo,  setAddingTo]  = useState(null)
  const [newTask,   setNewTask]   = useState('')
  const [newCat,    setNewCat]    = useState('Work')
  const [timeModal, setTimeModal] = useState(null) // { day, taskId }
  const [timeInput, setTimeInput] = useState('')

  const CATEGORIES = ['Work','Study','Exercise','Personal','Social']
  const CATEGORY_COLORS = { Work:'#f97316',Study:'#fb923c',Exercise:'#86efac',Personal:'#fde68a',Social:'#fca5a5' }

  const allTasks  = Object.values(tasks).flat()
  const done      = allTasks.filter(t => t.done).length
  const total     = allTasks.length
  const pct       = total > 0 ? Math.round((done / total) * 100) : 0
  const totalHrs  = allTasks.reduce((s, t) => s + (t.timeSpent || 0), 0)

  const toggleTask = (day, id) =>
    setTasks(prev => ({
      ...prev,
      [day]: prev[day].map(t => t.id === id ? { ...t, done: !t.done } : t),
    }))

  const removeTask = (day, id) =>
    setTasks(prev => ({ ...prev, [day]: prev[day].filter(t => t.id !== id) }))

  const confirmAdd = (day) => {
    if (!newTask.trim()) { setAddingTo(null); return }
    setTasks(prev => ({
      ...prev,
      [day]: [...(prev[day]||[]), {
        id: `${day}-${Date.now()}`, name: newTask.trim(),
        done: false, category: newCat, timeSpent: null,
      }],
    }))
    setNewTask(''); setAddingTo(null)
  }

  const saveTime = (day, taskId) => {
    const hrs = parseFloat(timeInput)
    if (isNaN(hrs) || hrs < 0) { setTimeModal(null); return }
    setTasks(prev => ({
      ...prev,
      [day]: prev[day].map(t => t.id === taskId ? { ...t, timeSpent: hrs } : t),
    }))
    setTimeModal(null); setTimeInput('')
  }

  // Today highlight
  const todayIdx = new Date().getDay()
  const todayDay = todayIdx === 0 ? 'Sun' : DAYS[todayIdx - 1]

  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm p-6 border border-orange-50 dark:border-gray-700">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200">Weekly Planner</h2>
          <p className="text-xs text-gray-400 mt-0.5">Week of {weekKey} · {totalHrs}h tracked</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400">Progress</span>
            <div className="w-32 h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all duration-700"
                style={{ width:`${pct}%`, background:`linear-gradient(90deg, ${theme.primary}, ${theme.secondary})` }}/>
            </div>
            <span className="text-xs font-bold" style={{ color: theme.primary }}>{pct}%</span>
          </div>
          <button onClick={onShowSummary}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl font-medium transition-all hover:opacity-80"
            style={{ background: theme.primary + '15', color: theme.primary }}>
            <TrendingUp size={12} /> Summary
          </button>
        </div>
      </div>

      {/* 7 columns */}
      <div className="grid grid-cols-7 gap-2">
        {DAYS.map(day => (
          <div key={day} className="flex flex-col min-h-[280px]">
            {/* Day header */}
            <div className={`text-center py-2.5 rounded-xl text-sm font-semibold mb-3 shadow-sm ${day === todayDay ? 'ring-2 ring-offset-1' : ''}`}
              style={{ background:`linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`, color:'white', ringColor: theme.primary }}>
              {day}
              {day === todayDay && <div className="text-xs font-normal opacity-80">Today</div>}
            </div>

            {/* Tasks */}
            <div className="flex-1 space-y-1.5">
              {(tasks[day]||[]).map(task => (
                <div key={task.id}
                  className="group rounded-xl hover:bg-orange-50 dark:hover:bg-gray-700 transition-all p-1.5"
                  style={{ borderLeft: `2px solid ${CATEGORY_COLORS[task.category] || '#ccc'}` }}>
                  {/* Checkbox + name */}
                  <div className="flex items-start gap-1.5 cursor-pointer" onClick={() => toggleTask(day, task.id)}>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all duration-300 ${task.done ? 'border-transparent' : 'border-gray-300'}`}
                      style={task.done ? { background:`linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` } : {}}>
                      {task.done && <Check size={10} color="white" strokeWidth={3} />}
                    </div>
                    <span className={`text-xs leading-tight flex-1 text-gray-600 dark:text-gray-300 transition-all duration-300 ${task.done ? 'line-through opacity-40' : ''}`}>
                      {task.name}
                    </span>
                    <button onClick={e=>{e.stopPropagation();removeTask(day,task.id)}}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-300 hover:text-red-400 shrink-0">
                      <X size={10} />
                    </button>
                  </div>

                  {/* Time tracking row */}
                  <div className="flex items-center gap-1 mt-1 pl-6">
                    <button onClick={() => { setTimeModal({day, taskId: task.id}); setTimeInput(task.timeSpent?.toString()||'') }}
                      className="flex items-center gap-0.5 text-xs transition-all hover:opacity-80"
                      style={{ color: task.timeSpent ? theme.primary : '#9ca3af' }}>
                      <Clock size={9} />
                      <span>{task.timeSpent ? `${task.timeSpent}h` : 'log time'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add task */}
            {addingTo === day ? (
              <div className="mt-2 space-y-1">
                <input autoFocus value={newTask} onChange={e=>setNewTask(e.target.value)}
                  onKeyDown={e=>{if(e.key==='Enter')confirmAdd(day);if(e.key==='Escape'){setAddingTo(null);setNewTask('')}}}
                  placeholder="Task name…"
                  className="w-full text-xs px-2 py-1.5 rounded-lg border border-orange-200 outline-none focus:border-orange-400 dark:bg-gray-700 dark:text-gray-200 dark:border-gray-600"/>
                <select value={newCat} onChange={e=>setNewCat(e.target.value)}
                  className="w-full text-xs px-2 py-1 rounded-lg border border-orange-100 outline-none dark:bg-gray-700 dark:text-gray-200 dark:border-gray-600">
                  {CATEGORIES.map(c=><option key={c}>{c}</option>)}
                </select>
                <div className="flex gap-1">
                  <button onClick={()=>confirmAdd(day)} className="flex-1 text-xs py-1 rounded-lg text-white font-medium" style={{ background:theme.primary }}>Add</button>
                  <button onClick={()=>{setAddingTo(null);setNewTask('')}} className="flex-1 text-xs py-1 rounded-lg bg-gray-100 dark:bg-gray-600 text-gray-500 font-medium">Cancel</button>
                </div>
              </div>
            ) : (
              <button onClick={()=>setAddingTo(day)}
                className="mt-2 w-full flex items-center justify-center gap-1 py-2 rounded-xl border-2 border-dashed text-xs font-medium transition-all hover:opacity-80 active:scale-95"
                style={{ borderColor:theme.primary+'60', color:theme.primary, background:theme.primary+'08' }}>
                <Plus size={12} /> Add
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Time log modal */}
      {timeModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30 backdrop-blur-sm"
          onClick={()=>setTimeModal(null)}>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-5 w-72" onClick={e=>e.stopPropagation()}>
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1 flex items-center gap-2">
              <Clock size={14} style={{ color:theme.primary }} /> Log Time Spent
            </h3>
            <p className="text-xs text-gray-400 mb-3">How many hours did this task take?</p>
            <input type="number" step="0.5" min="0" max="24" value={timeInput}
              onChange={e=>setTimeInput(e.target.value)}
              onKeyDown={e=>e.key==='Enter'&&saveTime(timeModal.day,timeModal.taskId)}
              placeholder="e.g. 1.5"
              className="w-full px-3 py-2 text-sm border rounded-xl outline-none mb-3 dark:bg-gray-700 dark:text-gray-200"
              style={{ borderColor:theme.primary+'40' }} autoFocus/>
            <div className="flex gap-2">
              <button onClick={()=>setTimeModal(null)} className="flex-1 py-2 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-500 text-sm font-medium">Cancel</button>
              <button onClick={()=>saveTime(timeModal.day,timeModal.taskId)}
                className="flex-1 py-2 rounded-xl text-white text-sm font-medium" style={{ background:theme.primary }}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
