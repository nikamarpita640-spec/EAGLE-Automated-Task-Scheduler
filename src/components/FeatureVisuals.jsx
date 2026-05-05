import { useState, useEffect } from "react";
import { Bar } from "./shared";

/** Visual stats bar chart shown in the Features panel. */
export function VisStats({ vis }) {
  return (
    <div>
      <div style={{ fontSize:13,fontWeight:700,color:"var(--text-dark)",marginBottom:20 }}>📊 This Week</div>
      <Bar label="Focus Time" pct={85} delay={0}   vis={vis} />
      <Bar label="Meetings"   pct={60} delay={150} vis={vis} />
      <Bar label="Breaks"     pct={40} delay={300} vis={vis} />
      <div style={{ display:"flex",gap:24,marginTop:24,paddingTop:20,borderTop:"1px solid rgba(139,92,246,.1)" }}>
        {[["24","Tasks"],["6.5","Hours"],["12","Streak"]].map(([value,label]) => (
          <div key={label} style={{ textAlign:"center" }}>
            <div style={{ fontSize:24,fontWeight:700,color:"var(--purple)",fontFamily:"'Cormorant Garamond',serif" }}>{value}</div>
            <div style={{ fontSize:11,color:"var(--text-soft)" }}>{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Cycling reminder list shown in the Features panel. */
export function SmartRem() {
  const [active, setActive] = useState(0);
  const reminders = [
    { icon:"🏃", text:"Time for your morning run!", time:"7:00 AM"  },
    { icon:"📋", text:"Team standup in 5 minutes",  time:"9:55 AM"  },
    { icon:"☕", text:"Break time — you've earned it!", time:"11:30 AM" },
  ];

  useEffect(() => {
    const t = setInterval(() => setActive((i) => (i + 1) % 3), 2500);
    return () => clearInterval(t);
  }, []);

  return (
    <div>
      <div style={{ fontSize:13,fontWeight:700,color:"var(--text-dark)",marginBottom:20 }}>🔔 Smart Reminders</div>
      {reminders.map((rem, i) => (
        <div
          key={i}
          style={{
            display:"flex",alignItems:"center",gap:14,
            padding:"14px 16px",borderRadius:14,
            background:  i === active ? "rgba(139,92,246,.1)" : "rgba(255,255,255,.5)",
            border: `1px solid ${i === active ? "rgba(139,92,246,.25)" : "transparent"}`,
            marginBottom:10,
            transition:"all .5s ease",
            transform: i === active ? "translateX(4px)" : "translateX(0)",
          }}
        >
          <span style={{ fontSize:20 }}>{rem.icon}</span>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:13,fontWeight:500,color:"var(--text-dark)" }}>{rem.text}</div>
            <div style={{ fontSize:11,color:"var(--text-soft)",marginTop:2 }}>{rem.time}</div>
          </div>
          {i === active && <div style={{ width:8,height:8,borderRadius:"50%",background:"var(--purple)",flexShrink:0 }}/>}
        </div>
      ))}
    </div>
  );
}

/** Auto-schedule animation shown in the Features panel. */
export function AutoSched() {
  const [filled, setFilled] = useState([]);
  const slots  = ["9:00 AM","10:30 AM","12:00 PM","2:00 PM","4:00 PM"];
  const tasks  = ["Deep Work","Team Sync","Lunch Break","Review","Planning"];
  const colors = ["#8B5CF6","#7C3AED","#A78BFA","#8B5CF6","#C4B5FD"];

  useEffect(() => {
    slots.forEach((_, i) =>
      setTimeout(() => setFilled((prev) => [...prev, i]), i * 450 + 300)
    );
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <div style={{ fontSize:13,fontWeight:700,color:"var(--text-dark)",marginBottom:20 }}>📅 Auto-filling your day…</div>
      {slots.map((slot, i) => (
        <div
          key={i}
          style={{
            display:"flex",alignItems:"center",gap:12,marginBottom:10,
            opacity: filled.includes(i) ? 1 : 0.25,
            transition:"opacity .5s ease",
          }}
        >
          <span style={{ fontSize:11,color:"var(--text-soft)",width:58 }}>{slot}</span>
          <div
            style={{
              flex:1,height:32,borderRadius:8,
              background: filled.includes(i)
                ? `linear-gradient(90deg,${colors[i]},${colors[i]}88)`
                : "rgba(139,92,246,.08)",
              display:"flex",alignItems:"center",paddingLeft:12,
              transition:"all .5s ease",
              transform: filled.includes(i) ? "scaleX(1)" : "scaleX(0)",
              transformOrigin:"left",
            }}
          >
            <span style={{ fontSize:12,color:filled.includes(i)?"white":"transparent",fontWeight:600 }}>
              {tasks[i]}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
