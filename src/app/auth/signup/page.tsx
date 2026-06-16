"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignUpPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1400));
    router.push("/dashboard");
  };

  return (
    <div style={{
      minHeight: "100vh", background: "var(--bg-primary)",
      display: "flex", alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden",
    }}>
      <div className="orb orb-blue" style={{ width: 500, height: 500, top: -100, right: -100, opacity: 0.2 }} />
      <div className="orb orb-pink" style={{ width: 350, height: 350, bottom: -100, left: -100, opacity: 0.15 }} />
      <div className="grid-dots" style={{ position: "absolute", inset: 0, opacity: 0.3 }} />

      <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 440, padding: "0 20px" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: "linear-gradient(135deg, #6366f1, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, boxShadow: "0 0 24px rgba(99,102,241,0.5)" }}>🧠</div>
            <span className="gradient-text" style={{ fontSize: 22, fontWeight: 800, fontFamily: "Outfit, sans-serif" }}>LearnSphere AI</span>
          </Link>
        </div>

        <div style={{
          background: "rgba(13,20,36,0.9)", border: "1px solid rgba(99,102,241,0.25)",
          borderRadius: 24, padding: 40, backdropFilter: "blur(24px)",
          boxShadow: "0 40px 80px rgba(0,0,0,0.4)",
        }}>
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>🎓</div>
            <h1 style={{ fontSize: 26, fontWeight: 800, fontFamily: "Outfit, sans-serif", marginBottom: 6 }}>Create your account</h1>
            <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>Start your AI learning journey today — it's free</p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { key: "name", label: "Full Name", placeholder: "Alex Johnson", type: "text" },
              { key: "email", label: "Email", placeholder: "alex@example.com", type: "email" },
              { key: "password", label: "Password", placeholder: "Create a strong password", type: "password" },
            ].map(f => (
              <div key={f.key}>
                <label style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: 6 }}>{f.label}</label>
                <input
                  className="input-field"
                  type={f.type}
                  placeholder={f.placeholder}
                  value={(form as Record<string, string>)[f.key]}
                  onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                  required
                />
              </div>
            ))}
            <button type="submit" className="btn-primary" style={{ marginTop: 8, padding: "14px", fontSize: 15, borderRadius: 12 }} disabled={loading}>
              {loading ? (
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
                  <span style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", display: "inline-block", animation: "spin-slow 0.8s linear infinite" }} />
                  Creating account...
                </span>
              ) : "Create Account →"}
            </button>
          </form>
          
          <div style={{ textAlign: "center", marginTop: 24, fontSize: 13, color: "var(--text-muted)" }}>
            By signing up, you agree to our Terms of Service
          </div>
          <div style={{ textAlign: "center", marginTop: 12, fontSize: 14, color: "var(--text-secondary)" }}>
            Already have an account?{" "}
            <Link href="/auth/signin" style={{ color: "#a5b4fc", fontWeight: 600, textDecoration: "none" }}>Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
