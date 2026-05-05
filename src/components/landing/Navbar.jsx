import { useState, useEffect } from "react";

const MENUS = {
  "Made For": [
    { icon: "💼", label: "Professionals", sub: "Boost workplace efficiency" },
    { icon: "🎓", label: "Students",      sub: "Ace your academic goals" },
    { icon: "🏗️", label: "Project Leads", sub: "Manage teams effortlessly" },
  ],
  "Resources": [
    { icon: "📖", label: "Documentation", sub: "Learn Eagle inside-out" },
    { icon: "🎬", label: "Video Guides",  sub: "Watch and learn" },
    { icon: "💬", label: "Community",     sub: "Connect with users" },
  ],
};

export default function Navbar({ onLogin }) {
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered]   = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 16,
        left: "50%",
        transform: "translateX(-50%)",
        width: "calc(100% - 48px)",
        maxWidth: 1100,
        background: scrolled ? "rgba(255,255,255,.9)" : "rgba(255,255,255,.72)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        border: "1px solid rgba(255,255,255,.9)",
        borderRadius: 16,
        padding: "14px 28px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: scrolled
          ? "0 8px 40px rgba(139,92,246,.15)"
          : "0 4px 20px rgba(139,92,246,.08)",
        transition: "all .4s ease",
        zIndex: 1000,
      }}
    >
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 34, height: 34, borderRadius: "50%",
            background: "linear-gradient(135deg,#8B5CF6,#C4B5FD)",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 4px 12px rgba(139,92,246,.35)",
          }}
        >
          <span style={{ color: "white", fontSize: 16 }}>🦅</span>
        </div>
        <span
          style={{
            fontFamily: "'Cormorant Garamond',serif",
            fontSize: 18, fontWeight: 600,
            letterSpacing: ".15em",
            color: "var(--text-dark)",
          }}
        >
          EAGLE
        </span>
      </div>

      {/* Nav links + CTA */}
      <div style={{ display: "flex", alignItems: "center", gap: 36, position: "relative" }}>
        {Object.entries(MENUS).map(([name, items]) => (
          <div
            key={name}
            style={{ position: "relative" }}
            onMouseEnter={() => setHovered(name)}
            onMouseLeave={() => setHovered(null)}
          >
            <span className="nav-link">{name}</span>

            {/* Dropdown */}
            <div
              style={{
                position: "absolute",
                top: "calc(100% + 16px)",
                left: "50%",
                background: "rgba(255,255,255,.97)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(139,92,246,.15)",
                borderRadius: 16,
                padding: "12px",
                width: 220,
                boxShadow: "0 20px 60px rgba(139,92,246,.15)",
                opacity: hovered === name ? 1 : 0,
                transform: hovered === name
                  ? "translateX(-50%) translateY(0) scaleY(1)"
                  : "translateX(-50%) translateY(-8px) scaleY(.9)",
                transformOrigin: "top center",
                transition: "all .3s cubic-bezier(.34,1.2,.64,1)",
                pointerEvents: hovered === name ? "auto" : "none",
                zIndex: 100,
              }}
            >
              {items.map((item) => (
                <div
                  key={item.label}
                  style={{
                    display: "flex", alignItems: "center", gap: 12,
                    padding: "10px 12px", borderRadius: 10, cursor: "pointer",
                    transition: "background .2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(139,92,246,.08)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <span style={{ fontSize: 18 }}>{item.icon}</span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-dark)" }}>{item.label}</div>
                    <div style={{ fontSize: 11, color: "var(--text-soft)" }}>{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Login CTA */}
        <button
          onClick={onLogin}
          style={{
            background: "linear-gradient(135deg,#8B5CF6,#C4B5FD)",
            color: "white", border: "none", borderRadius: 99,
            padding: "10px 24px", fontSize: 13, fontWeight: 600,
            fontFamily: "'DM Sans',sans-serif", cursor: "pointer",
            letterSpacing: ".03em",
            animation: "glowPulse 3s ease-in-out infinite",
            transition: "transform .2s,box-shadow .2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.06)";
            e.currentTarget.style.animation = "none";
            e.currentTarget.style.boxShadow = "0 0 30px rgba(139,92,246,.6)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.animation = "glowPulse 3s ease-in-out infinite";
            e.currentTarget.style.boxShadow = "";
          }}
        >
          Login
        </button>
      </div>
    </nav>
  );
}
