"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

const RECENT_DOCS = [
  { id: "1", title: "Biology Chapter 7 - Cell Division", pages: 24, progress: 78, icon: "🧬", color: "#10b981", lastStudied: "2h ago", quizScore: 85 },
  { id: "2", title: "Physics: Quantum Mechanics", pages: 48, progress: 45, icon: "⚛️", color: "#6366f1", lastStudied: "1d ago", quizScore: 62 },
  { id: "3", title: "History: World War II", pages: 36, progress: 92, icon: "📜", color: "#f59e0b", lastStudied: "3h ago", quizScore: 94 },
  { id: "4", title: "Mathematics: Calculus", pages: 52, progress: 30, icon: "∫", color: "#8b5cf6", lastStudied: "2d ago", quizScore: 71 },
];

const QUICK_ACTIONS = [
  { icon: "📤", label: "Upload Document", desc: "Add new study material", href: "/dashboard/library", color: "#6366f1" },
  { icon: "💬", label: "AI Chat", desc: "Ask questions from your docs", href: "/dashboard/chat", color: "#8b5cf6" },
  { icon: "🧩", label: "Take a Quiz", desc: "Test your knowledge", href: "/dashboard/quiz", color: "#10b981" },
  { icon: "📝", label: "Get Summary", desc: "Quick content overview", href: "/dashboard/summary", color: "#06b6d4" },
];

const RECOMMENDATIONS = [
  { topic: "Mitosis vs Meiosis", reason: "You scored 60% on this topic", priority: "high", icon: "🧬" },
  { topic: "Wave-Particle Duality", reason: "Not studied in 5 days", priority: "medium", icon: "⚛️" },
  { topic: "D-Day Operations", reason: "Almost mastered!", priority: "low", icon: "📜" },
];

export default function DashboardPage() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => setCount(c => Math.min(c + 1, 24)), 50);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      {/* Welcome */}
      <div style={{
        background: "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1))",
        border: "1px solid rgba(99,102,241,0.25)", borderRadius: 20, padding: "28px 32px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        position: "relative", overflow: "hidden",
      }}>
        <div className="orb orb-purple" style={{ width: 300, height: 300, top: -100, right: 0, opacity: 0.2 }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: 13, color: "#a5b4fc", fontWeight: 600, marginBottom: 6 }}>Good morning! 🌟</div>
          <h1 style={{ fontSize: 28, fontWeight: 800, fontFamily: "Outfit, sans-serif", marginBottom: 8 }}>
            Welcome back, <span className="gradient-text">Alex</span> 👋
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>You have 3 topics recommended for review today. Keep up the great work!</p>
        </div>
        <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: 52, marginBottom: 4 }}>🔥</div>
          <div style={{ fontSize: 36, fontWeight: 900, color: "#f59e0b", fontFamily: "Outfit, sans-serif" }}>18</div>
          <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Day Streak</div>
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
        {[
          { label: "Documents", value: count, suffix: "", icon: "📚", color: "#6366f1", sub: "+2 this week" },
          { label: "Quizzes Taken", value: 47, suffix: "", icon: "🧩", color: "#10b981", sub: "Avg 82% score" },
          { label: "Study Hours", value: 128, suffix: "h", icon: "⏱️", color: "#06b6d4", sub: "+4h this week" },
          { label: "Topics Mastered", value: 31, suffix: "", icon: "🏆", color: "#f59e0b", sub: "12 in progress" },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ fontSize: 24 }}>{s.icon}</div>
              <div className="badge badge-primary" style={{ fontSize: 11 }}>↑</div>
            </div>
            <div style={{ fontSize: 30, fontWeight: 800, color: s.color, fontFamily: "Outfit, sans-serif" }}>{s.value}{s.suffix}</div>
            <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 4 }}>{s.label}</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Quick Actions</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
          {QUICK_ACTIONS.map(a => (
            <Link key={a.label} href={a.href} style={{ textDecoration: "none" }}>
              <div style={{
                background: `${a.color}12`, border: `1px solid ${a.color}30`,
                borderRadius: 14, padding: "20px", cursor: "pointer",
                transition: "all 0.3s ease",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.borderColor = `${a.color}60`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.borderColor = `${a.color}30`; }}
              >
                <div style={{ fontSize: 28, marginBottom: 10 }}>{a.icon}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>{a.label}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{a.desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Two Column: Recent Docs + Recommendations */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 24 }}>
        {/* Recent Documents */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700 }}>Recent Documents</h2>
            <Link href="/dashboard/library" style={{ fontSize: 13, color: "#a5b4fc", textDecoration: "none", fontWeight: 600 }}>View All →</Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {RECENT_DOCS.map(doc => (
              <div key={doc.id} className="doc-card" style={{ display: "flex", gap: 16, alignItems: "center" }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: `${doc.color}18`, border: `1px solid ${doc.color}33`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 22, flexShrink: 0,
                }}>{doc.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginBottom: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{doc.title}</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 8 }}>{doc.pages} pages · Last studied {doc.lastStudied}</div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${doc.progress}%` }} />
                  </div>
                </div>
                <div style={{ textAlign: "center", flexShrink: 0 }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: doc.quizScore > 80 ? "#10b981" : doc.quizScore > 65 ? "#f59e0b" : "#ef4444" }}>{doc.quizScore}%</div>
                  <div style={{ fontSize: 10, color: "var(--text-muted)" }}>Quiz Score</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6, flexShrink: 0 }}>
                  <Link href={`/dashboard/chat/${doc.id}`}><button className="btn-ghost" style={{ fontSize: 12, padding: "6px 12px" }}>💬 Chat</button></Link>
                  <Link href={`/dashboard/quiz/${doc.id}`}><button className="btn-ghost" style={{ fontSize: 12, padding: "6px 12px" }}>🧩 Quiz</button></Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Recommendations */}
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>🎯 AI Recommendations</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {RECOMMENDATIONS.map(r => (
              <div key={r.topic} style={{
                background: "rgba(13,20,36,0.6)", border: "1px solid rgba(99,102,241,0.15)",
                borderRadius: 12, padding: "14px 16px",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                  <div style={{ fontSize: 20 }}>{r.icon}</div>
                  <span className={`badge ${r.priority === "high" ? "badge-pink" : r.priority === "medium" ? "badge-yellow" : "badge-green"}`}>
                    {r.priority === "high" ? "🔴 High" : r.priority === "medium" ? "🟡 Medium" : "🟢 Good"}
                  </span>
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{r.topic}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 10 }}>{r.reason}</div>
                <button className="btn-primary" style={{ fontSize: 12, padding: "6px 14px", borderRadius: 8, width: "100%" }}>Study Now</button>
              </div>
            ))}
          </div>
          
          <div style={{ marginTop: 16, background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)", borderRadius: 12, padding: "14px 16px" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#6ee7b7", marginBottom: 6 }}>📅 Today's Goal</div>
            <div style={{ fontSize: 12, color: "var(--text-secondary)", marginBottom: 10 }}>Study for 45 minutes</div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: "60%", background: "linear-gradient(90deg, #10b981, #06b6d4)" }} />
            </div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 6 }}>27 / 45 minutes</div>
          </div>
        </div>
      </div>
    </div>
  );
}
