"use client";
import { useState } from "react";

const WEEKLY_DATA = [
  { day: "Mon", score: 72, time: 45 },
  { day: "Tue", score: 85, time: 60 },
  { day: "Wed", score: 68, time: 30 },
  { day: "Thu", score: 91, time: 75 },
  { day: "Fri", score: 88, time: 55 },
  { day: "Sat", score: 94, time: 90 },
  { day: "Sun", score: 78, time: 40 },
];

const TOPICS = [
  { name: "Cell Division - Mitosis", mastery: 88, quizzes: 5, icon: "🧬", status: "mastered" },
  { name: "Quantum Mechanics Basics", mastery: 62, quizzes: 3, icon: "⚛️", status: "learning" },
  { name: "WWII Timeline & Events", mastery: 94, quizzes: 7, icon: "📜", status: "mastered" },
  { name: "Calculus - Derivatives", mastery: 45, quizzes: 2, icon: "∫", status: "needs-work" },
  { name: "Organic Chemistry", mastery: 71, quizzes: 4, icon: "⚗️", status: "learning" },
  { name: "Macroeconomics Models", mastery: 38, quizzes: 1, icon: "📊", status: "needs-work" },
];

const STREAK_DATA = Array.from({ length: 35 }, (_, i) => {
  const r = Math.random();
  return r > 0.7 ? 4 : r > 0.5 ? 3 : r > 0.3 ? 2 : r > 0.15 ? 1 : 0;
});

export default function ProgressPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "topics" | "activity">("overview");
  const maxScore = Math.max(...WEEKLY_DATA.map(d => d.score));
  const maxTime = Math.max(...WEEKLY_DATA.map(d => d.time));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <h1 style={{ fontSize: 24, fontWeight: 800, fontFamily: "Outfit, sans-serif", marginBottom: 4 }}>📈 Learning Progress</h1>
        <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>Track your growth, identify weak areas, and celebrate milestones</p>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, background: "rgba(13,20,36,0.6)", padding: 6, borderRadius: 12, border: "1px solid rgba(99,102,241,0.15)", width: "fit-content" }}>
        {[["overview", "📊 Overview"], ["topics", "🎯 Topics"], ["activity", "📅 Activity"]].map(([key, label]) => (
          <button key={key} onClick={() => setActiveTab(key as typeof activeTab)} style={{
            padding: "8px 18px", borderRadius: 8, fontSize: 13, fontWeight: 600,
            border: "none", cursor: "pointer", transition: "all 0.2s",
            background: activeTab === key ? "linear-gradient(135deg, #6366f1, #8b5cf6)" : "transparent",
            color: activeTab === key ? "white" : "var(--text-secondary)",
          }}>{label}</button>
        ))}
      </div>

      {activeTab === "overview" && (
        <>
          {/* Summary cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {[
              { label: "Overall Score", val: "82%", icon: "🎯", color: "#6366f1", sub: "+5% this week" },
              { label: "Study Streak", val: "18 days", icon: "🔥", color: "#f59e0b", sub: "Personal best!" },
              { label: "Total Hours", val: "128h", icon: "⏱️", color: "#10b981", sub: "This semester" },
              { label: "Quizzes Done", val: "47", icon: "🧩", color: "#8b5cf6", sub: "3 this week" },
            ].map(s => (
              <div key={s.label} className="stat-card">
                <div style={{ fontSize: 28, marginBottom: 10 }}>{s.icon}</div>
                <div style={{ fontSize: 28, fontWeight: 900, color: s.color, fontFamily: "Outfit, sans-serif" }}>{s.val}</div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>{s.label}</div>
                <div style={{ fontSize: 11, color: s.color, marginTop: 4, fontWeight: 600 }}>{s.sub}</div>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div style={{ background: "rgba(13,20,36,0.6)", border: "1px solid rgba(99,102,241,0.15)", borderRadius: 16, padding: "24px" }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>📊 Quiz Scores This Week</h3>
            <div style={{ display: "flex", gap: 12, alignItems: "flex-end", height: 180 }}>
              {WEEKLY_DATA.map((d, i) => (
                <div key={d.day} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: d.score === maxScore ? "#a5b4fc" : "var(--text-muted)" }}>{d.score}%</div>
                  <div style={{
                    width: "100%", borderRadius: "6px 6px 0 0",
                    height: `${(d.score / 100) * 140}px`,
                    background: d.score === maxScore
                      ? "linear-gradient(180deg, #6366f1, #8b5cf6)"
                      : "linear-gradient(180deg, rgba(99,102,241,0.5), rgba(99,102,241,0.2))",
                    transition: "all 0.3s",
                    position: "relative", overflow: "hidden",
                  }}>
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg, transparent, rgba(255,255,255,0.1))" }} />
                  </div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 600 }}>{d.day}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Study Time Chart */}
          <div style={{ background: "rgba(13,20,36,0.6)", border: "1px solid rgba(99,102,241,0.15)", borderRadius: 16, padding: "24px" }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>⏱️ Daily Study Time (minutes)</h3>
            <div style={{ display: "flex", gap: 12, alignItems: "flex-end", height: 140 }}>
              {WEEKLY_DATA.map(d => (
                <div key={d.day} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)" }}>{d.time}m</div>
                  <div style={{
                    width: "100%", borderRadius: "6px 6px 0 0",
                    height: `${(d.time / maxTime) * 110}px`,
                    background: "linear-gradient(180deg, rgba(16,185,129,0.7), rgba(6,182,212,0.4))",
                  }} />
                  <div style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 600 }}>{d.day}</div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {activeTab === "topics" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {TOPICS.map(t => (
            <div key={t.name} style={{ background: "rgba(13,20,36,0.6)", border: "1px solid rgba(99,102,241,0.15)", borderRadius: 14, padding: "18px 20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ fontSize: 28, flexShrink: 0 }}>{t.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{t.name}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{t.quizzes} quizzes</span>
                      <span className={`badge ${t.status === "mastered" ? "badge-green" : t.status === "learning" ? "badge-yellow" : "badge-pink"}`}>
                        {t.status === "mastered" ? "✅ Mastered" : t.status === "learning" ? "📚 Learning" : "⚠️ Needs Work"}
                      </span>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div className="progress-bar" style={{ flex: 1 }}>
                      <div className="progress-fill" style={{
                        width: `${t.mastery}%`,
                        background: t.status === "mastered" ? "linear-gradient(90deg, #10b981, #06b6d4)" : t.status === "learning" ? "linear-gradient(90deg, #f59e0b, #ec4899)" : "linear-gradient(90deg, #ef4444, #f59e0b)",
                      }} />
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 700, color: t.mastery >= 80 ? "#10b981" : t.mastery >= 60 ? "#f59e0b" : "#ef4444", minWidth: 36 }}>{t.mastery}%</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "activity" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Heatmap */}
          <div style={{ background: "rgba(13,20,36,0.6)", border: "1px solid rgba(99,102,241,0.15)", borderRadius: 16, padding: "24px" }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>📅 Study Heatmap</h3>
            <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 20 }}>Last 35 days of activity</p>
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
              {STREAK_DATA.map((level, i) => (
                <div key={i} className={`heatmap-cell heatmap-l${level}`} title={`Day ${i + 1}`} />
              ))}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 12, fontSize: 11, color: "var(--text-muted)" }}>
              <span>Less</span>
              {[0, 1, 2, 3, 4].map(l => <div key={l} className={`heatmap-cell heatmap-l${l}`} />)}
              <span>More</span>
            </div>
          </div>

          {/* Milestones */}
          <div style={{ background: "rgba(13,20,36,0.6)", border: "1px solid rgba(99,102,241,0.15)", borderRadius: 16, padding: "24px" }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>🏆 Achievements</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 14 }}>
              {[
                { icon: "🔥", label: "18-Day Streak", color: "#f59e0b", earned: true },
                { icon: "🧩", label: "Quiz Master", color: "#6366f1", earned: true },
                { icon: "📚", label: "Bookworm", color: "#10b981", earned: true },
                { icon: "⭐", label: "Perfect Score", color: "#ec4899", earned: true },
                { icon: "🚀", label: "Speed Learner", color: "#06b6d4", earned: false },
                { icon: "🎓", label: "Scholar", color: "#8b5cf6", earned: false },
              ].map(a => (
                <div key={a.label} style={{
                  textAlign: "center", padding: "20px 12px", borderRadius: 14,
                  background: a.earned ? `${a.color}12` : "rgba(255,255,255,0.03)",
                  border: `1px solid ${a.earned ? `${a.color}30` : "rgba(255,255,255,0.06)"}`,
                  opacity: a.earned ? 1 : 0.4,
                }}>
                  <div style={{ fontSize: 36, marginBottom: 8 }}>{a.icon}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: a.earned ? a.color : "var(--text-muted)" }}>{a.label}</div>
                  {a.earned && <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>✓ Earned</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
