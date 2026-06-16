"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    router.push("/dashboard");
  };

  return (
    <div style={{
      minHeight: "100vh", background: "var(--bg-primary)",
      display: "flex", alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden",
    }}>
      <div className="orb orb-purple" style={{ width: 500, height: 500, top: -100, left: -100, opacity: 0.2 }} />
      <div className="orb orb-cyan" style={{ width: 400, height: 400, bottom: -100, right: -100, opacity: 0.15 }} />
      <div className="grid-dots" style={{ position: "absolute", inset: 0, opacity: 0.3 }} />

      <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 440, padding: "0 20px" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: "linear-gradient(135deg, #6366f1, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, boxShadow: "0 0 24px rgba(99,102,241,0.5)" }}>🧠</div>
            <span className="gradient-text" style={{ fontSize: 22, fontWeight: 800, fontFamily: "Outfit, sans-serif" }}>LearnSphere AI</span>
          </Link>
        </div>

        {/* Card */}
        <div style={{
          background: "rgba(13,20,36,0.9)", border: "1px solid rgba(99,102,241,0.25)",
          borderRadius: 24, padding: 40, backdropFilter: "blur(24px)",
          boxShadow: "0 40px 80px rgba(0,0,0,0.4), 0 0 0 1px rgba(99,102,241,0.1)",
        }}>
          <h1 style={{ fontSize: 26, fontWeight: 800, fontFamily: "Outfit, sans-serif", marginBottom: 8 }}>Welcome back</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 14, marginBottom: 32 }}>Sign in to continue your learning journey</p>

          {/* Demo banner */}
          <div style={{
            background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)",
            borderRadius: 10, padding: "10px 14px", marginBottom: 24,
            display: "flex", alignItems: "center", gap: 8,
          }}>
            <span>💡</span>
            <span style={{ fontSize: 13, color: "#6ee7b7" }}>Demo mode: use any email & password</span>
          </div>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: 6 }}>Email</label>
              <input
                className="input-field"
                type="email"
                placeholder="student@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: 6 }}>Password</label>
              <input
                className="input-field"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn-primary" style={{ marginTop: 8, padding: "14px", fontSize: 15, borderRadius: 12 }} disabled={loading}>
              {loading ? (
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
                  <span style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", display: "inline-block", animation: "spin-slow 0.8s linear infinite" }} />
                  Signing in...
                </span>
              ) : "Sign In →"}
            </button>
          </form>

          <div style={{ textAlign: "center", marginTop: 24, fontSize: 14, color: "var(--text-secondary)" }}>
            Don't have an account?{" "}
            <Link href="/auth/signup" style={{ color: "#a5b4fc", fontWeight: 600, textDecoration: "none" }}>Sign up free</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
