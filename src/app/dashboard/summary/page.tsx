"use client";
import Link from "next/link";
import { useState } from "react";

const SAMPLE_DOCS = [
  { id: "1", title: "Biology Chapter 7 - Cell Division", pages: 24, icon: "🧬", color: "#10b981", type: "PDF" },
  { id: "2", title: "Physics: Quantum Mechanics", pages: 48, icon: "⚛️", color: "#6366f1", type: "PDF" },
  { id: "3", title: "History: World War II", pages: 36, icon: "📜", color: "#f59e0b", type: "PDF" },
  { id: "4", title: "Mathematics: Calculus", pages: 52, icon: "∫", color: "#8b5cf6", type: "PDF" },
  { id: "5", title: "Chemistry: Organic Reactions", pages: 31, icon: "⚗️", color: "#06b6d4", type: "PDF" },
  { id: "6", title: "Economics: Macroeconomics", pages: 67, icon: "📊", color: "#ec4899", type: "PDF" },
];

export default function SummarySelectionPage() {
  const [search, setSearch] = useState("");
  const filtered = SAMPLE_DOCS.filter(d => d.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <h1 style={{ fontSize: 24, fontWeight: 800, fontFamily: "Outfit, sans-serif", marginBottom: 4 }}>📝 Select a Document to Summarize</h1>
        <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>Choose a document below to get AI-generated summaries, key points, and flashcards.</p>
      </div>

      <input
        className="input-field"
        placeholder="🔍 Search documents..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ maxWidth: 400 }}
      />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
        {filtered.map((doc, i) => (
          <Link href={`/dashboard/summary/${doc.id}`} key={doc.id} style={{ textDecoration: "none" }}>
            <div className="doc-card animate-slide-up" style={{ animationDelay: `${i * 0.05}s`, height: "100%", display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: `${doc.color}18`, border: `1px solid ${doc.color}33`,
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
                }}>{doc.icon}</div>
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 6, lineHeight: 1.4, color: "var(--text-primary)" }}>{doc.title}</div>
              <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 16, flex: 1 }}>
                {doc.pages} pages · AI-indexed
              </div>
              <button className="btn-primary" style={{ width: "100%", padding: "10px", fontSize: 13, borderRadius: 8, background: `linear-gradient(135deg, ${doc.color}, ${doc.color}aa)` }}>
                View Summary →
              </button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
