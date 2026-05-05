import { Dots } from "./shared";

export default function Hero({ onLogin }) {
  return (
    <section
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#F3EFFE 0%,#F5F0FF 40%,#F8F5FF 70%,#fff 100%)",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: 100,
      }}
    >
      {/* Blobs */}
      <div style={{ position:"absolute",top:"-10%",right:"-5%",width:500,height:500,borderRadius:"50%",background:"radial-gradient(circle,rgba(139,92,246,.18) 0%,transparent 70%)",animation:"blobPulse 8s ease-in-out infinite" }}/>
      <div style={{ position:"absolute",bottom:"5%",left:"-8%",width:400,height:400,borderRadius:"50%",background:"radial-gradient(circle,rgba(196,181,253,.15) 0%,transparent 70%)",animation:"blobPulse2 10s ease-in-out infinite" }}/>
      <Dots />

      <div style={{ maxWidth:1100,margin:"0 auto",padding:"0 48px",width:"100%",position:"relative",zIndex:1 }}>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:60,alignItems:"center" }}>

          {/* Left — copy */}
          <div style={{ animation:"slideInL .9s ease forwards" }}>
            <div style={{ display:"inline-flex",alignItems:"center",gap:8,background:"rgba(139,92,246,.1)",border:"1px solid rgba(139,92,246,.25)",borderRadius:99,padding:"6px 16px",marginBottom:28,animation:"fadeIn .6s .3s ease both" }}>
              <span style={{ fontSize:10,color:"var(--purple)",fontWeight:700,letterSpacing:".12em" }}>✦ INTRODUCING EAGLE 2.0</span>
            </div>

            <h1 style={{ fontFamily:"'Cormorant Garamond',serif",lineHeight:1.05,marginBottom:24 }}>
              <span style={{ display:"block",fontSize:"clamp(48px,5.5vw,76px)",fontWeight:600,color:"var(--text-dark)",letterSpacing:"-.02em" }}>NO MORE</span>
              <span style={{ display:"block",fontSize:"clamp(48px,5.5vw,76px)",fontWeight:300,color:"var(--purple)",letterSpacing:".02em",fontStyle:"italic" }}>PROCRASTINATION.</span>
            </h1>

            <p style={{ fontSize:16,color:"var(--text-mid)",lineHeight:1.8,maxWidth:420,marginBottom:36,animation:"fadeUp .8s .5s ease both",opacity:0 }}>
              Transform your daily chaos into effortless productivity.<br/>
              Eagle learns your habits and creates the perfect schedule for you.
            </p>

            <div style={{ display:"flex",gap:14,alignItems:"center",animation:"fadeUp .8s .7s ease both",opacity:0 }}>
              <button
                onClick={onLogin}
                style={{ background:"linear-gradient(135deg,#8B5CF6,#C4B5FD)",color:"white",border:"none",borderRadius:99,padding:"16px 36px",fontSize:15,fontWeight:600,fontFamily:"'DM Sans',sans-serif",cursor:"pointer",boxShadow:"0 8px 30px rgba(139,92,246,.4)",transition:"all .3s cubic-bezier(.34,1.56,.64,1)",animation:"glowPulse 3s ease-in-out infinite" }}
                onMouseEnter={(e) => { e.currentTarget.style.transform="translateY(-3px) scale(1.04)"; e.currentTarget.style.boxShadow="0 16px 50px rgba(139,92,246,.5)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow="0 8px 30px rgba(139,92,246,.4)"; }}
              >
                Start with Eagle →
              </button>
              <span style={{ fontSize:13,color:"var(--text-soft)" }}>Free forever · No credit card</span>
            </div>

            {/* Stats row */}
            <div style={{ display:"flex",gap:32,marginTop:48,animation:"fadeUp .8s .9s ease both",opacity:0 }}>
              {[["24K+","Active Users"],["98%","Satisfaction"],["4.9★","App Rating"]].map(([value,label]) => (
                <div key={label}>
                  <div style={{ fontSize:22,fontWeight:700,color:"var(--purple)",fontFamily:"'Cormorant Garamond',serif" }}>{value}</div>
                  <div style={{ fontSize:12,color:"var(--text-soft)",marginTop:2 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — dashboard card */}
          <div style={{ animation:"slideInR .9s .2s ease forwards",opacity:0,position:"relative" }}>
            <div style={{ animation:"floatY 6s ease-in-out infinite",position:"relative" }}>
              <div className="gc" style={{ borderRadius:24,padding:28 }}>
                <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24 }}>
                  <div>
                    <div style={{ fontSize:11,color:"var(--text-soft)",letterSpacing:".08em",marginBottom:4 }}>GOOD MORNING ✦</div>
                    <div style={{ fontSize:18,fontWeight:700,color:"var(--text-dark)" }}>Today's Overview</div>
                  </div>
                  <div style={{ width:40,height:40,borderRadius:12,background:"linear-gradient(135deg,#8B5CF6,#C4B5FD)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18 }}>📅</div>
                </div>

                {[
                  { icon:"📊", label:"Tasks Completed", value:"8/12", pct:67  },
                  { icon:"🔔", label:"Team Meeting",     value:"In 30 min", pct:null },
                  { icon:"📈", label:"Productivity",     value:"85%", pct:85  },
                ].map((item, i) => (
                  <div
                    key={i}
                    style={{ background:"rgba(255,255,255,.8)",borderRadius:14,padding:"14px 16px",marginBottom:10,display:"flex",alignItems:"center",gap:14,transition:"transform .2s",animation:`fadeUp .6s ${.3+i*.15}s ease both`,opacity:0 }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "translateX(4px)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "")}
                  >
                    <div style={{ width:36,height:36,borderRadius:10,background:"rgba(139,92,246,.12)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0 }}>{item.icon}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ display:"flex",justifyContent:"space-between",marginBottom:item.pct?6:0 }}>
                        <span style={{ fontSize:13,fontWeight:500,color:"var(--text-dark)" }}>{item.label}</span>
                        <span style={{ fontSize:13,fontWeight:700,color:"var(--purple)" }}>{item.value}</span>
                      </div>
                      {item.pct && (
                        <div style={{ height:5,background:"rgba(139,92,246,.12)",borderRadius:99,overflow:"hidden" }}>
                          <div style={{ height:"100%",borderRadius:99,background:"linear-gradient(90deg,#8B5CF6,#C4B5FD)",width:`${item.pct}%`,transition:"width 2s ease" }}/>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {/* Floating badges */}
                <div style={{ position:"absolute",top:-20,right:-20,background:"rgba(255,255,255,.92)",backdropFilter:"blur(16px)",border:"1px solid rgba(139,92,246,.2)",borderRadius:14,padding:"10px 16px",boxShadow:"0 8px 30px rgba(139,92,246,.15)",animation:"floatY2 4s 1s ease-in-out infinite" }}>
                  <div style={{ fontSize:11,color:"var(--text-soft)" }}>🔥 Streak</div>
                  <div style={{ fontSize:20,fontWeight:700,color:"var(--purple)",fontFamily:"'Cormorant Garamond',serif" }}>12 days</div>
                </div>
                <div style={{ position:"absolute",bottom:-18,left:-16,background:"rgba(255,255,255,.92)",backdropFilter:"blur(16px)",border:"1px solid rgba(139,92,246,.2)",borderRadius:14,padding:"10px 16px",boxShadow:"0 8px 30px rgba(139,92,246,.12)",animation:"floatY2 5s 2s ease-in-out infinite" }}>
                  <div style={{ fontSize:11,color:"var(--text-soft)" }}>⚡ Focus Time</div>
                  <div style={{ fontSize:20,fontWeight:700,color:"var(--purple)",fontFamily:"'Cormorant Garamond',serif" }}>6.5 hrs</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
