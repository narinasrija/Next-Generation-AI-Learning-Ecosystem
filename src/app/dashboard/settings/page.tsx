"use client";
import { useState } from "react";

export default function SettingsPage() {
  const [profile, setProfile] = useState({ name: "Alex Johnson", email: "alex@example.com", university: "MIT", year: "3rd Year", subject: "Biology" });
  const [notifs, setNotifs] = useState({ dailyReminder: true, quizResults: true, weeklyReport: false, streakAlerts: true });
  const [aiPrefs, setAiPrefs] = useState({ responseStyle: "detailed", language: "english", difficulty: "adaptive" });
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    await new Promise(r => setTimeout(r, 800));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 720 }}>
      <div>
        <h1 style={{ fontSize: 24, fontWeight: 800, fontFamily: "Outfit, sans-serif", marginBottom: 4 }}>⚙️ Settings</h1>
        <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>Manage your profile, preferences, and AI settings</p>
      </div>

      {saved && (
        <div style={{
          position: "fixed", top: 20, right: 20, zIndex: 200,
          background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.4)",
          borderRadius: 12, padding: "14px 20px",
          display: "flex", alignItems: "center", gap: 10,
          backdropFilter: "blur(20px)",
        }}>
          <span>✅</span>
          <span style={{ color: "#6ee7b7", fontWeight: 600 }}>Settings saved successfully!</span>
        </div>
      )}

      {/* Profile */}
      <div style={{ background: "rgba(13,20,36,0.6)", border: "1px solid rgba(99,102,241,0.15)", borderRadius: 16, padding: "24px" }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>👤 Profile Information</h3>
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 24 }}>
          <div style={{
            width: 72, height: 72, borderRadius: "50%",
            background: "linear-gradient(135deg, #6366f1, #ec4899)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 28, fontWeight: 700, color: "white",
            boxShadow: "0 0 24px rgba(99,102,241,0.4)",
          }}>A</div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>{profile.name}</div>
            <div style={{ fontSize: 13, color: "var(--text-muted)" }}>{profile.email}</div>
            <button className="btn-ghost" style={{ fontSize: 12, marginTop: 6, padding: "4px 12px", border: "1px solid rgba(99,102,241,0.2)", borderRadius: 6 }}>Change Avatar</button>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {[
            { key: "name", label: "Full Name", type: "text" },
            { key: "email", label: "Email", type: "email" },
            { key: "university", label: "University / Institution", type: "text" },
            { key: "year", label: "Year of Study", type: "text" },
          ].map(f => (
            <div key={f.key}>
              <label style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: 6 }}>{f.label}</label>
              <input
                className="input-field"
                type={f.type}
                value={(profile as Record<string, string>)[f.key]}
                onChange={e => setProfile(prev => ({ ...prev, [f.key]: e.target.value }))}
              />
            </div>
          ))}
        </div>
      </div>

      {/* AI Preferences */}
      <div style={{ background: "rgba(13,20,36,0.6)", border: "1px solid rgba(99,102,241,0.15)", borderRadius: 16, padding: "24px" }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>🤖 AI Learning Preferences</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {[
            { key: "responseStyle", label: "Response Style", options: [["simple", "Simple & Clear"], ["detailed", "Detailed & Thorough"], ["concise", "Concise & Quick"]] },
            { key: "difficulty", label: "Difficulty Level", options: [["adaptive", "Adaptive (AI decides)"], ["beginner", "Beginner"], ["intermediate", "Intermediate"], ["advanced", "Advanced"]] },
          ].map(pref => (
            <div key={pref.key}>
              <label style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: 10 }}>{pref.label}</label>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {pref.options.map(([val, label]) => (
                  <button key={val} onClick={() => setAiPrefs(p => ({ ...p, [pref.key]: val }))} style={{
                    padding: "8px 16px", borderRadius: 8, fontSize: 13, cursor: "pointer",
                    border: (aiPrefs as Record<string, string>)[pref.key] === val ? "2px solid #6366f1" : "1px solid rgba(99,102,241,0.2)",
                    background: (aiPrefs as Record<string, string>)[pref.key] === val ? "rgba(99,102,241,0.15)" : "transparent",
                    color: (aiPrefs as Record<string, string>)[pref.key] === val ? "#a5b4fc" : "var(--text-secondary)",
                    transition: "all 0.2s",
                  }}>{label}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Notifications */}
      <div style={{ background: "rgba(13,20,36,0.6)", border: "1px solid rgba(99,102,241,0.15)", borderRadius: 16, padding: "24px" }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>🔔 Notifications</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            { key: "dailyReminder", label: "Daily Study Reminder", desc: "Get reminded to study every day" },
            { key: "quizResults", label: "Quiz Results", desc: "Notifications after completing quizzes" },
            { key: "weeklyReport", label: "Weekly Progress Report", desc: "Summary of your week's learning" },
            { key: "streakAlerts", label: "Streak Alerts", desc: "Don't lose your study streak!" },
          ].map(n => (
            <div key={n.key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{n.label}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{n.desc}</div>
              </div>
              <button
                onClick={() => setNotifs(prev => ({ ...prev, [n.key]: !prev[n.key as keyof typeof prev] }))}
                style={{
                  width: 44, height: 24, borderRadius: 12, border: "none", cursor: "pointer",
                  background: (notifs as Record<string, boolean>)[n.key] ? "linear-gradient(135deg, #6366f1, #8b5cf6)" : "rgba(255,255,255,0.1)",
                  position: "relative", transition: "all 0.3s",
                  boxShadow: (notifs as Record<string, boolean>)[n.key] ? "0 0 12px rgba(99,102,241,0.5)" : "none",
                }}
              >
                <div style={{
                  position: "absolute", top: 2, width: 20, height: 20, borderRadius: "50%", background: "white",
                  left: (notifs as Record<string, boolean>)[n.key] ? 22 : 2,
                  transition: "left 0.3s", boxShadow: "0 2px 4px rgba(0,0,0,0.3)",
                }} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Danger Zone */}
      <div style={{ background: "rgba(239,68,68,0.05)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 16, padding: "24px" }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, color: "#fca5a5" }}>⚠️ Danger Zone</h3>
        <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 14 }}>These actions are irreversible. Please proceed with caution.</p>
        <div style={{ display: "flex", gap: 12 }}>
          <button style={{ padding: "10px 20px", borderRadius: 10, border: "1px solid rgba(239,68,68,0.3)", background: "transparent", color: "#fca5a5", fontSize: 13, cursor: "pointer" }}>Clear All Data</button>
          <button style={{ padding: "10px 20px", borderRadius: 10, border: "1px solid rgba(239,68,68,0.3)", background: "rgba(239,68,68,0.1)", color: "#fca5a5", fontSize: 13, cursor: "pointer" }}>Delete Account</button>
        </div>
      </div>

      <div style={{ display: "flex", gap: 12 }}>
        <button className="btn-secondary" style={{ flex: 1, padding: "14px" }}>Cancel</button>
        <button className="btn-primary" style={{ flex: 2, padding: "14px", fontSize: 15 }} onClick={handleSave}>💾 Save All Settings</button>
      </div>
    </div>
  );
}
