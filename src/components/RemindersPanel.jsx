import React from 'react'
import { Bell, Sparkles, Clock } from 'lucide-react'
import { REMINDERS } from '../utils/constants'

export default function RemindersPanel({ theme }) {
  return (
    <div
      className="rounded-3xl shadow-sm p-5 border"
      style={{
        backgroundColor: 'white',
        borderColor: theme.primary + '22',
      }}
    >
      <div className="flex items-center gap-2 mb-4">
        <Bell size={15} style={{ color: theme.primary }} />
        <h2 className="text-base font-semibold text-gray-700 dark:text-gray-200">
          Reminders & Motivation
        </h2>
      </div>

      <div className="space-y-2 overflow-y-auto scrollbar-thin pr-1" style={{ maxHeight: '220px' }}>
        {REMINDERS.map((r) =>
          r.type === 'motivation' ? (
            <div
              key={r.id}
              className="p-3 rounded-2xl"
              style={{ background: theme.primary + '15' }}
            >
              <div className="flex items-start gap-2">
                <Sparkles size={13} className="mt-0.5 shrink-0" style={{ color: theme.primary }} />
                <div>
                  <p className="text-xs mb-0.5" style={{ color: theme.secondary }}>Daily Motivation</p>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{r.text}</p>
                </div>
              </div>
            </div>
          ) : (
            <div
              key={r.id}
              className="p-3 rounded-2xl"
              style={{ background: theme.accent + '30' }}
            >
              <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{r.text}</p>
              <div className="flex items-center gap-1 mt-1">
                <Clock size={11} style={{ color: theme.secondary }} />
                <p className="text-xs" style={{ color: theme.secondary }}>{r.time}</p>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  )
}
