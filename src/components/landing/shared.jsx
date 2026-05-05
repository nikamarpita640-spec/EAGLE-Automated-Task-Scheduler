import { useRef } from "react";

/**
 * Dots — animated floating particles used as a decorative background layer.
 * @param {number} n      - number of particles
 * @param {boolean} dark  - use light-on-dark palette (for dark backgrounds)
 */
export function Dots({ n = 16, dark = false }) {
  const particles = useRef(
    Array.from({ length: n }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 5 + 3,
      delay: Math.random() * 8,
      duration: Math.random() * 10 + 12,
      opacity: Math.random() * 0.35 + 0.1,
    }))
  ).current;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            bottom: "-8px",
            left: p.left,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            background: dark
              ? `rgba(196,181,253,${p.opacity})`
              : `rgba(139,92,246,${p.opacity + 0.1})`,
            animation: `drift ${p.duration}s ${p.delay}s infinite linear`,
          }}
        />
      ))}
    </div>
  );
}

/**
 * Bar — animated horizontal progress bar used in stats sections.
 * @param {string}  label   - bar label
 * @param {number}  pct     - fill percentage (0–100)
 * @param {number}  delay   - CSS transition delay in ms
 * @param {boolean} vis     - whether the bar should be filled (drives animation)
 */
export function Bar({ label, pct, delay = 0, vis }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <span style={{ fontSize: 13, color: "var(--text-mid)", fontWeight: 500 }}>{label}</span>
        <span style={{ fontSize: 13, color: "var(--purple)", fontWeight: 600 }}>{pct}%</span>
      </div>
      <div style={{ height: 8, background: "rgba(139,92,246,.12)", borderRadius: 99, overflow: "hidden" }}>
        <div
          style={{
            height: "100%",
            borderRadius: 99,
            background: "linear-gradient(90deg,#8B5CF6,#C4B5FD)",
            width: vis ? `${pct}%` : "0%",
            transition: `width 1.2s cubic-bezier(.4,0,.2,1) ${delay}ms`,
          }}
        />
      </div>
    </div>
  );
}
