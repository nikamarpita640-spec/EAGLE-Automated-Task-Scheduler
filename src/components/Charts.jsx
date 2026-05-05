import { useMemo } from 'react'
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from 'recharts'
import { DAYS } from '../utils/constants'

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) return (
    <div className="bg-white rounded-xl shadow-lg px-3 py-2 text-sm border border-orange-50">
      <p className="font-medium text-gray-700">{label || payload[0].name}</p>
      <p className="text-orange-500">{payload[0].value}{label ? ' tasks' : '%'}</p>
    </div>
  )
  return null
}

export default function Charts({ tasks, theme }) {
  // Generate category colors from theme
  const getCategoryColors = (themeColors) => {
    const { primary, secondary, accent } = themeColors
    return {
      Work: primary,
      Study: secondary,
      Exercise: accent,
      Personal: primary + 'aa',
      Social: secondary + 'bb',
    }
  }

  // Pie: real category breakdown from actual tasks
  const pieData = useMemo(() => {
    const counts = {}
    Object.values(tasks).flat().forEach(t => {
      counts[t.category] = (counts[t.category] || 0) + 1
    })
    const categoryColors = getCategoryColors(theme)
    return Object.entries(counts).map(([name, value]) => ({
      name, value, color: categoryColors[name] || theme.primary
    })).filter(d => d.value > 0)
  }, [tasks, theme])

  // Bar: completed tasks per day this week
  const barData = useMemo(() => DAYS.map(day => ({
    day,
    done:  (tasks[day] || []).filter(t => t.done).length,
    total: (tasks[day] || []).length,
  })), [tasks])

  const totalTasks = Object.values(tasks).flat().length
  const doneTasks  = Object.values(tasks).flat().filter(t => t.done).length

  return (
    <div className="grid grid-cols-2 gap-6 px-8 mb-6">
      {/* Time Investment */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm p-6 border border-orange-50 dark:border-gray-700">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200">Time Investment</h2>
          <span className="text-xs text-gray-400">{doneTasks}/{totalTasks} tasks done</span>
        </div>
        {pieData.length === 0 ? (
          <div className="flex items-center justify-center h-48 text-gray-300 text-sm">
            Add tasks to see your breakdown
          </div>
        ) : (
          <>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={88}
                  paddingAngle={3} dataKey="value"
                  startAngle={90} endAngle={-270}
                  animationBegin={0} animationDuration={800}
                  isAnimationActive={true}>
                  {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 justify-center mt-1">
              {pieData.map((item, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs text-gray-500">{item.name} ({item.value})</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Daily Streaks — live from tasks */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm p-6 border border-orange-50 dark:border-gray-700">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200">Daily Streaks</h2>
          <span className="text-xs text-gray-400">Completed tasks per day</span>
        </div>
        <ResponsiveContainer width="100%" height={230}>
          <BarChart data={barData} margin={{ top:5, right:10, left:-20, bottom:5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" vertical={false} />
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize:12, fill:'#9ca3af' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize:12, fill:'#9ca3af' }} allowDecimals={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: theme.primary + '10', radius:8 }} />
            <Bar dataKey="done" name="Done" fill={theme.primary}
              radius={[6,6,0,0]} animationDuration={800} animationBegin={200} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
