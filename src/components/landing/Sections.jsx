import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useInView } from "../hooks/useInView";
import { Dots } from "./shared";

// ── KickStart ─────────────────────────────────────────────────────────────────

export function KickStart() {
  const [ref, vis] = useInView(0.3);
  return (
    <section
      ref={ref}
      style={{
        minHeight: "60vh",
        background: "linear-gradient(160deg,#E8D5F9 0%,#F3EFFE 40%,#C4B5FD 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        textAlign: "center",
      }}
    >
      <div style={{ position:"absolute",inset:0,background:"radial-gradient(ellipse at center,rgba(255,255,255,.3) 0%,transparent 70%)" }}/>
      <Dots n={14} />
      <div style={{ position:"relative",zIndex:1 }}>
        <h2
          style={{
            fontFamily: "'Cormorant Garamond',serif",
            fontSize: "clamp(48px,7vw,96px)",
            fontWeight: 600,
            color: "var(--text-dark)",
            lineHeight: 1.1,
            letterSpacing: "-.01em",
            opacity: vis ? 1 : 0,
            transform: vis ? "translateY(0)" : "translateY(30px)",
            transition: "all .9s ease",
          }}
        >
          KICK START<br />YOUR DAY WITH
        </h2>
        <h2
          style={{
            fontFamily: "'Cormorant Garamond',serif",
            fontSize: "clamp(56px,8vw,110px)",
            fontWeight: 300,
            color: "rgba(139,92,246,.55)",
            fontStyle: "italic",
            letterSpacing: ".08em",
            opacity: vis ? 1 : 0,
            transform: vis ? "translateY(0)" : "translateY(40px)",
            transition: "all 1s .2s ease",
            marginTop: -8,
          }}
        >
          EAGLE
        </h2>
        <div style={{ display:"flex",justifyContent:"center",gap:10,marginTop:24,opacity:vis?1:0,transition:"opacity .8s .5s ease" }}>
          {[0,1,2,3,4].map((i) => (
            <div
              key={i}
              style={{
                width: i === 2 ? 28 : 8,
                height: 8,
                borderRadius: 99,
                background: i === 2 ? "var(--purple)" : "rgba(139,92,246,.3)",
                transition: "all .3s",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Categories ────────────────────────────────────────────────────────────────

const CATEGORIES = [
  { icon:"💼", title:"Work",       desc:"Stay on top of your professional goals" },
  { icon:"🎓", title:"Student",    desc:"Optimize your academic routines" },
  { icon:"📁", title:"Project",    desc:"Manage timelines and milestones" },
  { icon:"👥", title:"Management", desc:"Lead teams with clarity" },
];

export function Categories() {
  const [ref, vis] = useInView(0.2);
  return (
    <section ref={ref} style={{ padding:"100px 48px",maxWidth:1100,margin:"0 auto" }}>
      <div
        style={{
          textAlign:"center",marginBottom:60,
          opacity: vis ? 1 : 0,
          transform: vis ? "translateY(0)" : "translateY(20px)",
          transition: "all .7s ease",
        }}
      >
        <div style={{ fontSize:11,letterSpacing:".15em",color:"var(--purple)",fontWeight:700,marginBottom:16 }}>✦ BUILT FOR</div>
        <h2 style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(32px,4vw,52px)",fontWeight:600,color:"var(--text-dark)" }}>
          Built for <span style={{ color:"var(--purple)",fontStyle:"italic" }}>everyone</span>
        </h2>
        <p style={{ color:"var(--text-soft)",fontSize:15,marginTop:12 }}>Choose your path and let Eagle customize your experience</p>
      </div>

      <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:20 }}>
        {CATEGORIES.map((cat, i) => (
          <div
            key={i}
            className="cat-card"
            style={{
              opacity: vis ? 1 : 0,
              transform: vis ? "translateY(0)" : "translateY(30px)",
              transition: `all .6s ${i * 0.1}s ease`,
            }}
          >
            <div style={{ width:52,height:52,borderRadius:14,background:"rgba(139,92,246,.1)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,marginBottom:20 }}>
              {cat.icon}
            </div>
            <h3 style={{ fontSize:17,fontWeight:700,color:"var(--text-dark)",marginBottom:8 }}>{cat.title}</h3>
            <p style={{ fontSize:13,color:"var(--text-soft)",lineHeight:1.6 }}>{cat.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────

export function Footer() {
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();

  return (
    <footer
      style={{
        background: "linear-gradient(135deg,#E8D5F9 0%,#C4B5FD 50%,#8B5CF6 100%)",
        padding: "60px 80px 36px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ position:"absolute",inset:0,background:"radial-gradient(ellipse at 80% 50%,rgba(255,255,255,.15),transparent)",pointerEvents:"none" }}/>
      <div style={{ maxWidth:1100,margin:"0 auto",position:"relative" }}>

        {/* Top row: logo + nav links */}
        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:48 }}>

          {/* Logo + tooltip */}
          <div
            style={{ position:"relative" }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            <div style={{ display:"flex",alignItems:"center",gap:14,cursor:"pointer" }}>
              <div style={{ width:52,height:52,borderRadius:"50%",background:"rgba(255,255,255,.25)",backdropFilter:"blur(10px)",display:"flex",alignItems:"center",justifyContent:"center",border:"2px solid rgba(255,255,255,.4)",fontSize:24 }}>
                🦅
              </div>
              <span style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:22,fontWeight:600,letterSpacing:".15em",color:"white" }}>
                EAGLE
              </span>
            </div>
            {/* Tooltip */}
            <div
              style={{
                position:"absolute",bottom:"calc(100% + 12px)",left:0,
                background:"rgba(255,255,255,.96)",backdropFilter:"blur(16px)",
                borderRadius:14,padding:"14px 18px",maxWidth:280,
                fontSize:12,color:"var(--text-mid)",lineHeight:1.6,
                boxShadow:"0 12px 40px rgba(0,0,0,.12)",
                opacity: hovered ? 1 : 0,
                transform: hovered ? "translateY(0)" : "translateY(6px)",
                transition:"all .3s ease",pointerEvents:"none",
              }}
            >
              <span style={{ color:"var(--purple)",fontStyle:"italic" }}>
                Their ability to soar high above the earth links them to the sky, symbolizing liberation, spirit, and soul.
              </span>
            </div>
          </div>

          {/* Nav links */}
          <div style={{ display:"flex",gap:36 }}>
            {["About Us","Contact","Features","Inspiration"].map((link) => (
              <button
                key={link}
                className="ftrl"
                onClick={() => {
                  if (link === "About Us") navigate("/about");
                }}
              >{link}</button>
            ))}
          </div>
        </div>

        {/* Bottom: copyright */}
        <div style={{ borderTop:"1px solid rgba(255,255,255,.2)",paddingTop:24,textAlign:"center" }}>
          <p style={{ fontSize:13,color:"rgba(255,255,255,.65)",letterSpacing:".02em" }}>
            © 2026 Eagle. Designed to elevate your productivity.
          </p>
        </div>
      </div>
    </footer>
  );
}
