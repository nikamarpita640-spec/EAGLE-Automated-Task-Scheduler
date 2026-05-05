import { X, TrendingUp, Calendar } from 'lucide-react'

export default function WeeklySummaryModal({ data, theme, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden animate-slide-up">
        <div className="px-6 py-5 flex items-center justify-between"
          style={{ background: `linear-gradient(135deg, ${theme.primary}, #ec4899)` }}>
          <div className="flex items-center gap-2">
            <TrendingUp size={20} className="text-white" />
            <h2 className="text-white font-semibold text-lg">Weekly Summary 🦅</h2>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Calendar size={14} className="text-gray-400" />
            <span className="text-xs text-gray-400">Week of {data.week}</span>
          </div>

          {/* Task stats */}
          <div className="grid grid-cols-3 gap-3 mb-5">
            {(() => {
              const all  = Object.values(data.tasks).flat()
              const done = all.filter(t => t.done).length
              const hrs  = all.reduce((s, t) => s + (t.timeSpent || 0), 0)
              return [
                { label: 'Tasks Done',    value: `${done}/${all.length}`, color: theme.primary },
                { label: 'Completion',    value: `${all.length ? Math.round(done/all.length*100) : 0}%`, color: '#10b981' },
                { label: 'Hours Tracked', value: `${hrs}h`, color: '#8b5cf6' },
              ].map(s => (
                <div key={s.label} className="rounded-2xl p-3 text-center" style={{ background: s.color + '12' }}>
                  <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
                </div>
              ))
            })()}
          </div>

          {/* AI summary text */}
          <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-4 text-sm text-gray-700 dark:text-gray-200 leading-relaxed whitespace-pre-wrap max-h-64 overflow-y-auto scrollbar-thin">
            {data.text}
          </div>
        </div>
        <div className="px-6 pb-6">
          <button onClick={onClose}
            className="w-full py-3 rounded-2xl text-white font-medium text-sm transition-all hover:opacity-90"
            style={{ background: `linear-gradient(135deg, ${theme.primary}, #ec4899)` }}>
            Start New Week 🚀
          </button>
        </div>
      </div>
    </div>
  )
}
