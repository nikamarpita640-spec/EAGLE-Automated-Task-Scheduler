import React, { useEffect, useState } from 'react'

export default function LandingAnimation({ onComplete }) {
  const [phase, setPhase] = useState('draw') // 'draw' | 'glow' | 'text' | 'fadeout'

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('glow'),    2800)
    const t2 = setTimeout(() => setPhase('text'),    3400)
    const t3 = setTimeout(() => setPhase('fadeout'), 5200)
    const t4 = setTimeout(() => onComplete(),        6000)
    return () => [t1, t2, t3, t4].forEach(clearTimeout)
  }, [onComplete])

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden transition-opacity duration-700 ${
        phase === 'fadeout' ? 'opacity-0' : 'opacity-100'
      }`}
      style={{ background: 'linear-gradient(145deg, #1a0533 0%, #2d1458 40%, #3b0f6e 70%, #1a0533 100%)' }}
    >
      {/* Subtle radial glow behind eagle */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 520,
          height: 520,
          background: 'radial-gradient(circle, rgba(167,100,255,0.18) 0%, transparent 70%)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -55%)',
          transition: 'opacity 1s',
          opacity: phase === 'glow' || phase === 'text' ? 1 : 0,
        }}
      />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&display=swap');

        /* Each path gets stroke-dasharray = its own length, starts fully hidden, draws to visible */
        .eagle-path {
          fill: none;
          stroke: white;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-dashoffset: var(--len);
          stroke-dasharray: var(--len);
        }

        .drawing .eagle-path {
          animation: drawStroke var(--dur, 1.8s) cubic-bezier(0.4, 0, 0.2, 1) forwards;
          animation-delay: var(--delay, 0s);
        }

        @keyframes drawStroke {
          to { stroke-dashoffset: 0; }
        }

        .glow-phase .eagle-path {
          stroke-dashoffset: 0;
          animation: glowPulse 1.6s ease-in-out infinite alternate;
          filter: drop-shadow(0 0 6px rgba(255,200,100,0.9)) drop-shadow(0 0 18px rgba(249,115,22,0.7));
          stroke: #fbbf24;
          transition: stroke 0.6s ease;
        }

        @keyframes glowPulse {
          from { filter: drop-shadow(0 0 4px rgba(255,200,100,0.7)) drop-shadow(0 0 12px rgba(249,115,22,0.5)); }
          to   { filter: drop-shadow(0 0 12px rgba(255,220,80,1))   drop-shadow(0 0 30px rgba(249,115,22,0.9)) drop-shadow(0 0 50px rgba(251,146,60,0.5)); }
        }

        @keyframes textReveal {
          0%   { opacity: 0; transform: translateY(18px); letter-spacing: 0.6em; filter: blur(8px); }
          100% { opacity: 1; transform: translateY(0);    letter-spacing: 0.25em; filter: blur(0); }
        }
        @keyframes subtitleReveal {
          0%   { opacity: 0; transform: translateY(10px); }
          100% { opacity: 0.55; transform: translateY(0); }
        }

        .text-reveal {
          animation: textReveal 0.9s cubic-bezier(0.16,1,0.3,1) forwards;
        }
        .sub-reveal {
          animation: subtitleReveal 0.8s ease-out forwards;
          animation-delay: 0.3s;
          opacity: 0;
        }
      `}</style>

      <div className="flex flex-col items-center gap-6">
        {/* Eagle SVG — traced from reference image proportions */}
        <svg
          className={phase === 'draw' ? 'drawing' : phase === 'glow' || phase === 'text' ? 'glow-phase' : 'glow-phase'}
          width="320" height="300"
          viewBox="0 0 320 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* ── LEFT WING — outer edge ── */}
          <path className="eagle-path" strokeWidth="2.8"
            style={{ '--len': '520px', '--dur': '1.4s', '--delay': '0s' }}
            d="M155 140
               C140 125, 118 108, 92 95
               C70 84, 42 76, 18 80
               C10 81, 5 85, 8 90
               C12 96, 22 94, 35 93
               C52 92, 68 96, 80 104
               C62 100, 40 100, 22 106
               C14 109, 10 114, 14 117
               C28 114, 46 112, 62 116
               C44 122, 24 124, 12 130
               C7 133, 6 138, 11 139
               C28 136, 50 133, 68 138
               C50 146, 28 150, 14 158
               C9 161, 10 166, 16 166
               C38 160, 65 154, 88 155
               C110 156, 132 152, 155 140Z"
          />

          {/* ── LEFT WING — inner feather lines ── */}
          <path className="eagle-path" strokeWidth="1.6"
            style={{ '--len': '180px', '--dur': '0.9s', '--delay': '0.25s' }}
            d="M88 104 C82 116, 80 128, 84 138"/>
          <path className="eagle-path" strokeWidth="1.6"
            style={{ '--len': '160px', '--dur': '0.8s', '--delay': '0.35s' }}
            d="M108 100 C103 112, 102 126, 106 136"/>
          <path className="eagle-path" strokeWidth="1.5"
            style={{ '--len': '150px', '--dur': '0.8s', '--delay': '0.42s' }}
            d="M128 97 C124 110, 123 124, 127 134"/>
          <path className="eagle-path" strokeWidth="1.4"
            style={{ '--len': '130px', '--dur': '0.7s', '--delay': '0.48s' }}
            d="M144 98 C141 110, 141 122, 144 131"/>

          {/* ── RIGHT WING — outer edge ── */}
          <path className="eagle-path" strokeWidth="2.8"
            style={{ '--len': '520px', '--dur': '1.4s', '--delay': '0.05s' }}
            d="M165 140
               C180 125, 202 108, 228 95
               C250 84, 278 76, 302 80
               C310 81, 315 85, 312 90
               C308 96, 298 94, 285 93
               C268 92, 252 96, 240 104
               C258 100, 280 100, 298 106
               C306 109, 310 114, 306 117
               C292 114, 274 112, 258 116
               C276 122, 296 124, 308 130
               C313 133, 314 138, 309 139
               C292 136, 270 133, 252 138
               C270 146, 292 150, 306 158
               C311 161, 310 166, 304 166
               C282 160, 255 154, 232 155
               C210 156, 188 152, 165 140Z"
          />

          {/* ── RIGHT WING — inner feather lines ── */}
          <path className="eagle-path" strokeWidth="1.6"
            style={{ '--len': '180px', '--dur': '0.9s', '--delay': '0.28s' }}
            d="M232 104 C238 116, 240 128, 236 138"/>
          <path className="eagle-path" strokeWidth="1.6"
            style={{ '--len': '160px', '--dur': '0.8s', '--delay': '0.38s' }}
            d="M212 100 C217 112, 218 126, 214 136"/>
          <path className="eagle-path" strokeWidth="1.5"
            style={{ '--len': '150px', '--dur': '0.8s', '--delay': '0.45s' }}
            d="M192 97 C196 110, 197 124, 193 134"/>
          <path className="eagle-path" strokeWidth="1.4"
            style={{ '--len': '130px', '--dur': '0.7s', '--delay': '0.50s' }}
            d="M176 98 C179 110, 179 122, 176 131"/>

          {/* ── BODY ── */}
          <path className="eagle-path" strokeWidth="2.5"
            style={{ '--len': '280px', '--dur': '1.0s', '--delay': '0.6s' }}
            d="M155 140
               C152 155, 150 170, 152 185
               C154 198, 158 210, 160 222
               C162 210, 166 198, 168 185
               C170 170, 168 155, 165 140Z"
          />

          {/* ── TAIL feathers ── */}
          <path className="eagle-path" strokeWidth="2.2"
            style={{ '--len': '200px', '--dur': '0.8s', '--delay': '0.9s' }}
            d="M152 218 C144 232, 138 248, 135 265"/>
          <path className="eagle-path" strokeWidth="2.2"
            style={{ '--len': '180px', '--dur': '0.8s', '--delay': '0.95s' }}
            d="M157 222 C154 238, 152 254, 152 270"/>
          <path className="eagle-path" strokeWidth="2.2"
            style={{ '--len': '180px', '--dur': '0.8s', '--delay': '1.0s' }}
            d="M163 222 C166 238, 168 254, 168 270"/>
          <path className="eagle-path" strokeWidth="2.2"
            style={{ '--len': '200px', '--dur': '0.8s', '--delay': '1.05s' }}
            d="M168 218 C176 232, 182 248, 185 265"/>

          {/* ── NECK & HEAD ── */}
          <path className="eagle-path" strokeWidth="2.4"
            style={{ '--len': '220px', '--dur': '0.9s', '--delay': '1.1s' }}
            d="M155 140 C154 130, 153 120, 155 110 C157 100, 162 92, 168 86 C174 80, 182 76, 188 72"/>

          {/* ── HEAD outline ── */}
          <path className="eagle-path" strokeWidth="2.4"
            style={{ '--len': '260px', '--dur': '0.9s', '--delay': '1.3s' }}
            d="M188 72
               C196 68, 206 66, 214 70
               C222 74, 226 82, 224 90
               C222 98, 216 104, 208 106
               C200 108, 192 104, 188 98
               C184 92, 184 82, 188 72Z"
          />

          {/* ── BEAK ── */}
          <path className="eagle-path" strokeWidth="2.2"
            style={{ '--len': '120px', '--dur': '0.6s', '--delay': '1.55s' }}
            d="M222 78 C232 74, 244 72, 250 76 C244 80, 232 82, 224 86"/>
          <path className="eagle-path" strokeWidth="1.8"
            style={{ '--len': '80px', '--dur': '0.5s', '--delay': '1.68s' }}
            d="M224 86 C232 86, 242 84, 248 82"/>

          {/* ── EYE ── */}
          <circle className="eagle-path" strokeWidth="2"
            style={{ '--len': '50px', '--dur': '0.4s', '--delay': '1.85s' }}
            cx="204" cy="86" r="6"/>
          <circle className="eagle-path" strokeWidth="1.5"
            style={{ '--len': '22px', '--dur': '0.3s', '--delay': '2.0s' }}
            cx="204" cy="86" r="2.5"/>

          {/* ── TALONS ── */}
          <path className="eagle-path" strokeWidth="1.8"
            style={{ '--len': '120px', '--dur': '0.6s', '--delay': '2.1s' }}
            d="M152 265 C146 272, 138 278, 130 282 M152 265 C148 274, 144 280, 138 286 M152 265 C152 276, 150 282, 148 288"/>
          <path className="eagle-path" strokeWidth="1.8"
            style={{ '--len': '120px', '--dur': '0.6s', '--delay': '2.2s' }}
            d="M168 265 C172 272, 180 278, 188 282 M168 265 C170 274, 174 280, 180 286 M168 265 C168 276, 168 282, 170 288"/>
        </svg>

        {/* Text — appears in 'text' phase */}
        {(phase === 'text' || phase === 'fadeout') && (
          <div className="text-center -mt-2">
            <h1
              className="text-reveal"
              style={{
                fontFamily: "'Cinzel Decorative', serif",
                fontSize: 'clamp(3rem, 10vw, 5.5rem)',
                fontWeight: 700,
                background: 'linear-gradient(135deg, #fbbf24 0%, #f97316 50%, #fde68a 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                lineHeight: 1,
                letterSpacing: '0.25em',
                filter: 'drop-shadow(0 0 20px rgba(249,115,22,0.6))',
              }}
            >
              EAGLE
            </h1>
            <p
              className="sub-reveal uppercase mt-3 text-white"
              style={{
                fontFamily: "'Cinzel Decorative', serif",
                fontSize: '0.65rem',
                letterSpacing: '0.35em',
              }}
            >
              Your Productivity Companion
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
