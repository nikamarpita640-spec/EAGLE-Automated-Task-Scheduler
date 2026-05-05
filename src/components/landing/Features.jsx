import { useState } from "react";
import { useInView } from "../hooks/useInView";
import { VisStats, SmartRem, AutoSched } from "./FeatureVisuals";

const FEATURES = [
  {
    icon: "📊",
    title: "Visual Stats",
    desc: "Track your productivity with beautiful, real-time visualizations. See your progress at a glance and stay motivated.",
  },
  {
    icon: "🔔",
    title: "Smart Reminders",
    desc: "Never miss a deadline. Eagle sends intelligent, context-aware reminders that adapt to your schedule.",
  },
  {
    icon: "📅",
    title: "Auto Scheduling",
    desc: "Let Eagle build your perfect day automatically. It learns your preferences and optimises your calendar.",
  },
];

const VISUALS = [VisStats, SmartRem, AutoSched];

export default function Features() {
  const [active, setActive] = useState(0);
  const [ref, vis] = useInView(0.1);
  const ActiveVisual = VISUALS[active];

  return (
    <section ref={ref} style={{ padding:"100px 48px",maxWidth:1100,margin:"0 auto" }}>

      {/* Heading */}
      <div className={`sr ${vis ? "on" : ""}`} style={{ textAlign:"center",marginBottom:70 }}>
        <div style={{ fontSize:11,letterSpacing:".15em",color:"var(--purple)",fontWeight:700,marginBottom:16 }}>✦ FEATURES</div>
        <h2 style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(36px,4vw,54px)",fontWeight:600,color:"var(--text-dark)",marginBottom:8 }}>
          Everything you need,
        </h2>
        <h2 style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(36px,4vw,54px)",fontWeight:300,color:"var(--purple)",fontStyle:"italic" }}>
          beautifully simple
        </h2>
      </div>

      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:60,alignItems:"start" }}>

        {/* Sticky visual panel */}
        <div style={{ position:"sticky",top:120 }}>
          <div className="gc" style={{ borderRadius:24,padding:32,minHeight:300 }}>
            <ActiveVisual vis={vis} />
          </div>
          {/* Dot indicators */}
          <div style={{ display:"flex",gap:6,marginTop:16,justifyContent:"center" }}>
            {FEATURES.map((_, i) => (
              <div
                key={i}
                onClick={() => setActive(i)}
                style={{
                  height:3,borderRadius:99,cursor:"pointer",
                  background: i === active ? "var(--purple)" : "rgba(139,92,246,.2)",
                  width: i === active ? 32 : 16,
                  transition:"all .4s ease",
                }}
              />
            ))}
          </div>
        </div>

        {/* Feature steps */}
        <div style={{ display:"flex",flexDirection:"column",gap:20 }}>
          {FEATURES.map((f, i) => (
            <div
              key={i}
              className="feature-step"
              onClick={() => setActive(i)}
              style={{
                padding:"28px 32px",borderRadius:20,
                background: active === i ? "rgba(139,92,246,.08)" : "rgba(255,255,255,.6)",
                border: `1.5px solid ${active === i ? "rgba(139,92,246,.3)" : "rgba(139,92,246,.1)"}`,
                transition:"all .4s ease",
                opacity: vis ? 1 : 0,
                transform: vis ? "translateY(0)" : "translateY(20px)",
                transitionDelay: `${i * 0.15}s`,
              }}
            >
              <div style={{ display:"flex",alignItems:"center",gap:16,marginBottom:12 }}>
                <div style={{ width:48,height:48,borderRadius:14,background:active===i?"rgba(139,92,246,.15)":"rgba(139,92,246,.08)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22 }}>
                  {f.icon}
                </div>
                <h3 style={{ fontSize:20,fontWeight:700,color:"var(--text-dark)",fontFamily:"'Cormorant Garamond',serif" }}>{f.title}</h3>
              </div>
              <p style={{ fontSize:14,color:"var(--text-mid)",lineHeight:1.7 }}>{f.desc}</p>
              {active === i && (
                <div style={{ marginTop:16,display:"inline-flex",alignItems:"center",gap:6,color:"var(--purple)",fontSize:13,fontWeight:600 }}>
                  Learn more →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
