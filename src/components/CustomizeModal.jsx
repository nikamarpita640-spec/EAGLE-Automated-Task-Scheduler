import React, { useState } from 'react'
import { X, Sun, Moon } from 'lucide-react'
import { THEMES, FONTS, THEME_SWATCHES } from '../utils/constants'

export default function CustomizeModal({ isOpen, onClose, settings, onSave }) {
  const [localTheme, setLocalTheme] = useState(settings.themeName)
  const [localFont,  setLocalFont]  = useState(settings.font)
  const [localDark,  setLocalDark]  = useState(settings.darkMode)

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-full max-w-md mx-4 overflow-hidden animate-slide-up">

        {/* ── Modal Header ── */}
        <div
          className="px-6 py-5 flex items-center justify-between"
          style={{ background: 'linear-gradient(135deg, #f97316, #ec4899)' }}
        >
          <h2 className="text-white font-semibold text-lg">Customize Your Eagle</h2>
          <button onClick={onClose} className="text-white/80 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* ── Modal Body ── */}
        <div className="p-6 space-y-6 overflow-y-auto scrollbar-thin" style={{ maxHeight: '65vh' }}>

          {/* Color Palette */}
          <section>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
              🎨 Color Palette
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {Object.keys(THEMES).map((name) => (
                <button
                  key={name}
                  onClick={() => setLocalTheme(name)}
                  className={`p-4 rounded-2xl border-2 transition-all duration-200 ${
                    localTheme === name
                      ? 'border-orange-400 shadow-md scale-[1.03]'
                      : 'border-gray-100 dark:border-gray-700 hover:border-gray-200'
                  }`}
                >
                  <div className="flex gap-1.5 justify-center mb-2">
                    {THEME_SWATCHES[name].map((c) => (
                      <div key={c} className="w-6 h-6 rounded-full shadow-sm" style={{ backgroundColor: c }} />
                    ))}
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-300 text-center font-medium">{name}</p>
                </button>
              ))}
            </div>
          </section>

          {/* Font Family */}
          <section>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
              🔤 Font Family
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {FONTS.map((font) => (
                <button
                  key={font}
                  onClick={() => setLocalFont(font)}
                  className={`p-4 rounded-2xl border-2 transition-all duration-200 ${
                    localFont === font
                      ? 'border-orange-400 shadow-md scale-[1.03]'
                      : 'border-gray-100 dark:border-gray-700 hover:border-gray-200'
                  }`}
                  style={{ fontFamily: `${font}, sans-serif` }}
                >
                  <p className="text-xl font-medium text-gray-700 dark:text-gray-200 mb-1">Aa</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{font}</p>
                </button>
              ))}
            </div>
          </section>

          {/* Theme Mode */}
          <section>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
              🌗 Theme Mode
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setLocalDark(false)}
                className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all ${
                  !localDark
                    ? 'border-orange-400 bg-orange-50 dark:bg-orange-900/20 shadow-md scale-[1.03]'
                    : 'border-gray-100 dark:border-gray-700'
                }`}
              >
                <Sun size={22} className="text-amber-500" />
                <span className="text-sm text-gray-600 dark:text-gray-300 font-medium">Light Mode</span>
              </button>
              <button
                onClick={() => setLocalDark(true)}
                className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all ${
                  localDark
                    ? 'border-orange-400 bg-gray-700 shadow-md scale-[1.03]'
                    : 'border-gray-100 dark:border-gray-700'
                }`}
              >
                <Moon size={22} className="text-indigo-400" />
                <span className="text-sm text-gray-600 dark:text-gray-300 font-medium">Dark Mode</span>
              </button>
            </div>
          </section>
        </div>

        {/* ── Footer ── */}
        <div className="px-6 pb-6 pt-2 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-2xl bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-medium text-sm hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={() => onSave({ themeName: localTheme, font: localFont, darkMode: localDark })}
            className="flex-1 py-3 rounded-2xl text-white font-medium text-sm transition-all hover:opacity-90 active:scale-95"
            style={{ background: 'linear-gradient(135deg, #f97316, #ec4899)' }}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  )
}
