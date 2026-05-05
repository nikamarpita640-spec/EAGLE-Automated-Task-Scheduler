import { useState, useRef, useEffect } from 'react'
import { User, Mail, Globe, Languages, Settings, LogOut } from 'lucide-react'

export default function Header({ theme, user, onOpenCustomize, onLogout, weekKey }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  const displayName = user?.name || 'Eagle User'
  const displayEmail = user?.email || ''

  return (
    <header className="flex items-center justify-between px-8 py-5">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-md"
          style={{ background:`linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="white">
            <path d="M14 14 C10 6, 2 8, 0 14 C2 11, 7 10, 11 13 C8 15, 2 17, 0 14 C2 20, 10 22, 14 14Z" />
            <path d="M14 14 C18 6, 26 8, 28 14 C26 11, 21 10, 17 13 C20 15, 26 17, 28 14 C26 20, 18 22, 14 14Z" />
            <ellipse cx="14" cy="13" rx="3" ry="2.5" />
          </svg>
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">Eagle</h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">Your productivity companion</p>
        </div>
      </div>

      <div className="relative" ref={ref}>
        <button onClick={() => setOpen(!open)}
          className="flex items-center gap-3 bg-white dark:bg-gray-800 rounded-2xl px-4 py-2.5 shadow-sm hover:shadow-md transition-all duration-200 border border-orange-100 dark:border-gray-700">
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-white"
            style={{ background:`linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}>
            <User size={18} />
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">{displayName}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Pro User</p>
          </div>
        </button>

        {open && (
          <div className="absolute right-0 top-16 w-72 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 z-40 p-5"
            style={{ animation:'fadeIn .2s ease' }}>
            <div className="flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-gray-700 mb-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-white"
                style={{ background:`linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}>
                <User size={22} />
              </div>
              <div>
                <p className="font-semibold text-gray-800 dark:text-gray-100">{displayName}</p>
                <p className="text-xs text-gray-400">{displayEmail}</p>
              </div>
            </div>
            <div className="space-y-3 mb-4">
              {[
                { icon: Mail,      label:'Email',    value: displayEmail || '—' },
                { icon: Globe,     label:'Country',  value: user?.country || 'Not set' },
                { icon: Languages, label:'Language', value: user?.language || 'English' },
              ].map(({ icon:Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3">
                  <Icon size={15} style={{ color:theme.primary }} />
                  <div>
                    <p className="text-xs text-gray-400">{label}</p>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{value}</p>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={() => { setOpen(false); onOpenCustomize() }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all hover:opacity-90 mb-2"
              style={{ color:theme.primary, background:theme.primary+'18' }}>
              <Settings size={14} /> Customize
            </button>
            <button onClick={onLogout}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all hover:opacity-90 bg-red-50 text-red-500">
              <LogOut size={14} /> Log Out
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
