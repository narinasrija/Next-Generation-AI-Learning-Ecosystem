"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV = [
  { icon: "🏠", label: "Dashboard", href: "/dashboard" },
  { icon: "📚", label: "My Library", href: "/dashboard/library" },
  { icon: "💬", label: "AI Chat", href: "/dashboard/chat" },
  { icon: "📝", label: "Summarize", href: "/dashboard/summary" },
  { icon: "🧩", label: "Quiz", href: "/dashboard/quiz" },
  { icon: "📈", label: "Progress", href: "/dashboard/progress" },
  { icon: "⚙️", label: "Settings", href: "/dashboard/settings" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg-primary)" }}>
      {/* SIDEBAR */}
      <aside style={{
        width: sidebarOpen ? 240 : 70, flexShrink: 0,
        background: "rgba(7,11,20,0.95)", borderRight: "1px solid rgba(99,102,241,0.12)",
        display: "flex", flexDirection: "column",
        transition: "width 0.3s ease", overflow: "hidden",
        position: "sticky", top: 0, height: "100vh",
      }}>
        {/* Logo */}
        <div style={{ padding: "24px 16px", borderBottom: "1px solid rgba(99,102,241,0.1)", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, #6366f1, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0, boxShadow: "0 0 16px rgba(99,102,241,0.4)" }}>🧠</div>
          {sidebarOpen && <span className="gradient-text" style={{ fontSize: 17, fontWeight: 800, fontFamily: "Outfit, sans-serif", whiteSpace: "nowrap" }}>LearnSphere AI</span>}
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "16px 10px", display: "flex", flexDirection: "column", gap: 4 }}>
          {NAV.map(item => {
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} style={{ textDecoration: "none" }}>
                <div className={`sidebar-item ${active ? "active" : ""}`}
                  style={{ justifyContent: sidebarOpen ? "flex-start" : "center" }}>
                  <span style={{ fontSize: 18, flexShrink: 0 }}>{item.icon}</span>
                  {sidebarOpen && <span>{item.label}</span>}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* User info */}
        {sidebarOpen && (
          <div style={{ padding: "16px", borderTop: "1px solid rgba(99,102,241,0.1)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10, background: "rgba(99,102,241,0.08)" }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, #6366f1, #ec4899)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: "white" }}>A</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>Alex Johnson</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Free Plan</div>
              </div>
            </div>
          </div>
        )}

        {/* Toggle */}
        <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{
          background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.2)",
          borderRadius: 8, padding: "8px", margin: "8px", cursor: "pointer", color: "var(--text-secondary)",
          fontSize: 14, transition: "all 0.2s",
        }}>
          {sidebarOpen ? "◀" : "▶"}
        </button>
      </aside>

      {/* MAIN */}
      <main style={{ flex: 1, overflowY: "auto", overflowX: "hidden" }}>
        {/* Topbar */}
        <header style={{
          position: "sticky", top: 0, zIndex: 10,
          background: "rgba(7,11,20,0.9)", backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(99,102,241,0.1)",
          padding: "14px 28px", display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div style={{ fontSize: 14, color: "var(--text-muted)" }}>
            📍 {NAV.find(n => n.href === pathname)?.label || "Dashboard"}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ position: "relative" }}>
              <input className="input-field" placeholder="🔍 Search documents..." style={{ width: 220, padding: "8px 14px", fontSize: 13 }} />
            </div>
            <div className="badge badge-yellow">🔥 18 day streak</div>
            <Link href="/auth/signin">
              <button className="btn-ghost" style={{ fontSize: 13 }}>Sign Out</button>
            </Link>
          </div>
        </header>

        <div style={{ padding: "28px" }}>
          {children}
        </div>
      </main>
    </div>
  );
}
