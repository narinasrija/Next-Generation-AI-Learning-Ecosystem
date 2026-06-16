"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "About", href: "#stats" },
];

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div style={{ background: "var(--bg-primary)", minHeight: "100vh", overflowX: "hidden" }}>
      {/* ===== NAVBAR ===== */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        padding: "16px 40px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrolled ? "rgba(7,11,20,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(99,102,241,0.15)" : "none",
        transition: "all 0.3s ease",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: 36, height: 36, borderRadius: "10px",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, boxShadow: "0 0 20px rgba(99,102,241,0.5)",
          }}>🧠</div>
          <span style={{ fontSize: 20, fontWeight: 800, fontFamily: "Outfit, sans-serif" }} className="gradient-text">LearnSphere AI</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          {NAV_LINKS.map(l => (
            <a key={l.label} href={l.href} style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: 14, fontWeight: 500, transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--text-primary)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--text-secondary)")}>{l.label}</a>
          ))}
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <Link href="/auth/signin"><button className="btn-ghost" style={{ fontSize: 14 }}>Sign In</button></Link>
          <Link href="/auth/signup"><button className="btn-primary" style={{ padding: "10px 20px", fontSize: 14 }}>Get Started Free</button></Link>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        {/* Background orbs */}
        <div className="orb orb-purple" style={{ width: 600, height: 600, top: -100, left: -200, opacity: 0.2 }} />
        <div className="orb orb-cyan" style={{ width: 400, height: 400, bottom: 0, right: -100, opacity: 0.15 }} />
        <div className="orb orb-pink" style={{ width: 300, height: 300, top: "30%", right: "10%", opacity: 0.1 }} />
        {/* Grid dots */}
        <div className="grid-dots" style={{ position: "absolute", inset: 0, opacity: 0.4 }} />
        
        {/* Floating UI cards */}
        <div className="animate-float" style={{
          position: "absolute", top: "15%", left: "5%",
          background: "rgba(15,23,42,0.8)", border: "1px solid rgba(99,102,241,0.3)",
          borderRadius: 14, padding: "14px 18px", backdropFilter: "blur(20px)",
          boxShadow: "0 20px 40px rgba(99,102,241,0.2)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <span style={{ fontSize: 16 }}>📊</span>
            <span style={{ fontSize: 12, color: "var(--text-secondary)", fontWeight: 500 }}>Quiz Score</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: "#10b981" }}>94%</div>
          <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>+12% from last week</div>
        </div>

        <div className="animate-float-delay" style={{
          position: "absolute", top: "20%", right: "5%",
          background: "rgba(15,23,42,0.8)", border: "1px solid rgba(139,92,246,0.3)",
          borderRadius: 14, padding: "14px 18px", backdropFilter: "blur(20px)",
          boxShadow: "0 20px 40px rgba(139,92,246,0.2)", maxWidth: 220,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: "linear-gradient(135deg, #6366f1, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🤖</div>
            <span style={{ fontSize: 12, color: "#a5b4fc", fontWeight: 600 }}>AI Assistant</span>
          </div>
          <div style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.5 }}>"Photosynthesis converts light energy into glucose through..."</div>
        </div>

        <div className="animate-float" style={{
          animationDelay: "2s",
          position: "absolute", bottom: "15%", left: "6%",
          background: "rgba(15,23,42,0.8)", border: "1px solid rgba(6,182,212,0.3)",
          borderRadius: 14, padding: "14px 18px", backdropFilter: "blur(20px)",
        }}>
          <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 6 }}>STUDY STREAK</div>
          <div style={{ display: "flex", gap: 4 }}>
            {[1,1,1,1,0,1,1].map((v,i) => (
              <div key={i} style={{ width: 20, height: 20, borderRadius: 4, background: v ? "linear-gradient(135deg, #6366f1, #8b5cf6)" : "rgba(255,255,255,0.06)" }} />
            ))}
          </div>
          <div style={{ fontSize: 12, color: "#67e8f9", marginTop: 6, fontWeight: 600 }}>🔥 18 day streak!</div>
        </div>

        {/* Hero content */}
        <div style={{ textAlign: "center", maxWidth: 800, padding: "0 20px", position: "relative", zIndex: 1 }}>
          <div className="badge badge-primary animate-fade-in" style={{ marginBottom: 24, display: "inline-flex" }}>
            <span>✨</span> AI-Powered Learning Platform
          </div>
          <h1 className="animate-slide-up" style={{
            fontSize: "clamp(42px, 7vw, 80px)",
            fontWeight: 900,
            lineHeight: 1.1,
            fontFamily: "Outfit, sans-serif",
            marginBottom: 24,
          }}>
            <span style={{ color: "var(--text-primary)" }}>Study Smarter</span><br />
            <span className="gradient-text">with AI by Your Side</span>
          </h1>
          <p className="animate-slide-up delay-200" style={{
            fontSize: "clamp(16px, 2vw, 20px)",
            color: "var(--text-secondary)",
            lineHeight: 1.7,
            marginBottom: 40,
            maxWidth: 600,
            margin: "0 auto 40px",
          }}>
            Upload your notes, PDFs, and textbooks. Ask questions, get summaries, take quizzes — all powered by cutting-edge AI that adapts to how <em>you</em> learn.
          </p>
          <div className="animate-slide-up delay-300" style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/auth/signup">
              <button className="btn-primary" style={{ padding: "16px 36px", fontSize: 16, borderRadius: 14 }}>
                🚀 Start Learning Free
              </button>
            </Link>
            <Link href="/dashboard">
              <button className="btn-secondary" style={{ padding: "16px 36px", fontSize: 16, borderRadius: 14 }}>
                🎮 Try Demo
              </button>
            </Link>
          </div>
          <div className="animate-fade-in delay-500" style={{ marginTop: 40, display: "flex", gap: 32, justifyContent: "center", color: "var(--text-muted)", fontSize: 13 }}>
            {["✓ No credit card required", "✓ Free forever plan", "✓ Works with any PDF"].map(t => (
              <span key={t} style={{ color: "var(--text-secondary)" }}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section id="stats" style={{ padding: "60px 40px", borderTop: "1px solid var(--border-light)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
          {[
            { val: "50K+", label: "Active Students", icon: "👩‍🎓", color: "#6366f1" },
            { val: "1M+", label: "Documents Processed", icon: "📄", color: "#8b5cf6" },
            { val: "98%", label: "Satisfaction Rate", icon: "⭐", color: "#10b981" },
            { val: "3x", label: "Faster Learning", icon: "⚡", color: "#06b6d4" },
          ].map(s => (
            <div key={s.label} className="glass-card" style={{ borderRadius: 16, padding: "24px 20px", textAlign: "center" }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>{s.icon}</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: s.color, fontFamily: "Outfit, sans-serif" }}>{s.val}</div>
              <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section id="features" style={{ padding: "80px 40px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="badge badge-cyan" style={{ marginBottom: 16, display: "inline-flex" }}>Features</div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, fontFamily: "Outfit, sans-serif", marginBottom: 16 }}>
              Everything You Need to{" "}
              <span className="gradient-text">Learn Better</span>
            </h2>
            <p style={{ fontSize: 16, color: "var(--text-secondary)", maxWidth: 500, margin: "0 auto" }}>
              Powerful AI tools designed to supercharge your study sessions and help you achieve more.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
            {[
              { icon: "💬", title: "AI Chat with Documents", desc: "Ask any question from your uploaded study materials and get instant, accurate answers with citations.", color: "#6366f1", badge: "Core Feature" },
              { icon: "📝", title: "Smart Summarization", desc: "Generate chapter-wise, topic-wise, or full document summaries in seconds. Perfect for quick revision.", color: "#8b5cf6", badge: "Popular" },
              { icon: "🧩", title: "Quiz Generator", desc: "Automatically create MCQ, True/False, and short answer questions from any content to test your knowledge.", color: "#06b6d4", badge: "AI Powered" },
              { icon: "🎯", title: "Personalized Recommendations", desc: "AI analyzes your performance and suggests exactly what topics to study next for maximum retention.", color: "#10b981", badge: "Smart" },
              { icon: "🔍", title: "Semantic Search", desc: "Find any concept across all your documents instantly with AI-powered semantic understanding.", color: "#f59e0b", badge: "Fast" },
              { icon: "📈", title: "Progress Tracking", desc: "Track study streaks, quiz scores, and learning milestones on a beautiful analytics dashboard.", color: "#ec4899", badge: "Insights" },
            ].map((f, i) => (
              <div key={f.title} className="doc-card animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: 14,
                    background: `${f.color}22`,
                    border: `1px solid ${f.color}44`,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24,
                  }}>{f.icon}</div>
                  <span className="badge badge-primary" style={{ fontSize: 11 }}>{f.badge}</span>
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10, color: "var(--text-primary)" }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6 }}>{f.desc}</p>
                <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 6, color: f.color, fontSize: 13, fontWeight: 600 }}>
                  <span>Explore</span><span>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section id="how-it-works" style={{ padding: "80px 40px", borderTop: "1px solid var(--border-light)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="badge badge-green" style={{ marginBottom: 16, display: "inline-flex" }}>How It Works</div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, fontFamily: "Outfit, sans-serif" }}>
              Three Steps to <span className="gradient-text">Mastery</span>
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {[
              { step: "01", icon: "📤", title: "Upload Your Materials", desc: "Drag and drop any PDF, notes, or presentations. Our AI instantly processes and indexes the content for intelligent retrieval.", color: "#6366f1" },
              { step: "02", icon: "🤖", title: "Chat & Explore", desc: "Ask questions in plain English. Get detailed explanations, summaries, and insights pulled directly from your documents with source citations.", color: "#8b5cf6" },
              { step: "03", icon: "🏆", title: "Test & Track Progress", desc: "Take AI-generated quizzes, review weak areas, and watch your understanding grow on a real-time progress dashboard.", color: "#10b981" },
            ].map((s, i) => (
              <div key={s.step} style={{ display: "flex", gap: 40, alignItems: "center", padding: "40px 0", borderBottom: i < 2 ? "1px solid var(--border-light)" : "none" }}>
                <div style={{ position: "relative", flexShrink: 0 }}>
                  <div style={{
                    width: 80, height: 80, borderRadius: "50%",
                    background: `${s.color}18`, border: `2px solid ${s.color}44`,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32,
                  }}>{s.icon}</div>
                  <div style={{
                    position: "absolute", top: -8, right: -8,
                    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                    color: "white", borderRadius: 8, padding: "2px 8px", fontSize: 11, fontWeight: 800,
                  }}>{s.step}</div>
                </div>
                <div>
                  <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 10, color: s.color }}>{s.title}</h3>
                  <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.7 }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section style={{ padding: "80px 40px" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <div style={{
            background: "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1), rgba(6,182,212,0.1))",
            border: "1px solid rgba(99,102,241,0.3)",
            borderRadius: 24, padding: "60px 40px",
            position: "relative", overflow: "hidden",
          }}>
            <div className="orb orb-purple" style={{ width: 400, height: 400, top: -100, left: -100, opacity: 0.3 }} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🚀</div>
              <h2 style={{ fontSize: "clamp(24px, 4vw, 40px)", fontWeight: 800, fontFamily: "Outfit, sans-serif", marginBottom: 16 }}>
                Ready to <span className="gradient-text">Transform</span> How You Learn?
              </h2>
              <p style={{ color: "var(--text-secondary)", marginBottom: 32, fontSize: 16, lineHeight: 1.6 }}>
                Join 50,000+ students already studying smarter with LearnSphere AI. Start for free today.
              </p>
              <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
                <Link href="/auth/signup">
                  <button className="btn-primary" style={{ padding: "16px 36px", fontSize: 16 }}>
                    Start Free Today →
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer style={{ borderTop: "1px solid var(--border-light)", padding: "40px", textAlign: "center" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 16 }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: "linear-gradient(135deg, #6366f1, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🧠</div>
          <span style={{ fontWeight: 700, fontFamily: "Outfit, sans-serif" }} className="gradient-text">LearnSphere AI</span>
        </div>
        <p style={{ color: "var(--text-muted)", fontSize: 13 }}>© 2026 LearnSphere AI. Making education smarter, one student at a time.</p>
      </footer>
    </div>
  );
}
