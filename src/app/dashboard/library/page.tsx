"use client";
import Link from "next/link";
import { useState, useRef } from "react";

const SAMPLE_DOCS = [
  { id: "1", title: "Biology Chapter 7 - Cell Division", pages: 24, icon: "🧬", color: "#10b981", size: "2.4 MB", type: "PDF", date: "Today", progress: 78 },
  { id: "2", title: "Physics: Quantum Mechanics", pages: 48, icon: "⚛️", color: "#6366f1", size: "5.1 MB", type: "PDF", date: "Yesterday", progress: 45 },
  { id: "3", title: "History: World War II", pages: 36, icon: "📜", color: "#f59e0b", size: "3.7 MB", type: "PDF", date: "Jun 14", progress: 92 },
  { id: "4", title: "Mathematics: Calculus", pages: 52, icon: "∫", color: "#8b5cf6", size: "4.2 MB", type: "PDF", date: "Jun 12", progress: 30 },
  { id: "5", title: "Chemistry: Organic Reactions", pages: 31, icon: "⚗️", color: "#06b6d4", size: "2.9 MB", type: "PDF", date: "Jun 10", progress: 55 },
  { id: "6", title: "Economics: Macroeconomics", pages: 67, icon: "📊", color: "#ec4899", size: "6.3 MB", type: "PDF", date: "Jun 8", progress: 20 },
];

export default function LibraryPage() {
  const [docs, setDocs] = useState(SAMPLE_DOCS);
  const [dragging, setDragging] = useState(false);
  const [search, setSearch] = useState("");
  const [uploading, setUploading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = docs.filter(d => d.title.toLowerCase().includes(search.toLowerCase()));

  const handleUpload = async (file?: File) => {
    if (!file) return;
    setUploading(true);
    await new Promise(r => setTimeout(r, 2000));
    const newDoc = {
      id: String(docs.length + 1),
      title: file.name.replace(/\.[^/.]+$/, ""),
      pages: Math.floor(Math.random() * 50) + 10,
      icon: "📄",
      color: "#6366f1",
      size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
      type: "PDF",
      date: "Just now",
      progress: 0,
    };
    setDocs(prev => [newDoc, ...prev]);
    setUploading(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleUpload(file);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, fontFamily: "Outfit, sans-serif", marginBottom: 4 }}>📚 My Library</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>{docs.length} documents uploaded · AI-indexed and ready</p>
        </div>
        <button className="btn-primary" onClick={() => inputRef.current?.click()} style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span>+</span> Upload Document
        </button>
        <input ref={inputRef} type="file" accept=".pdf,.txt,.docx" style={{ display: "none" }} onChange={e => handleUpload(e.target.files?.[0])} />
      </div>

      {/* Success toast */}
      {showSuccess && (
        <div style={{
          position: "fixed", top: 20, right: 20, zIndex: 200,
          background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.4)",
          borderRadius: 12, padding: "14px 20px",
          display: "flex", alignItems: "center", gap: 10,
          backdropFilter: "blur(20px)", animation: "slide-up 0.3s ease",
        }}>
          <span>✅</span>
          <span style={{ color: "#6ee7b7", fontWeight: 600 }}>Document uploaded & indexed successfully!</span>
        </div>
      )}

      {/* Upload Area */}
      <div
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        style={{
          border: `2px dashed ${dragging ? "#6366f1" : "rgba(99,102,241,0.25)"}`,
          borderRadius: 16, padding: "40px",
          textAlign: "center", cursor: "pointer",
          background: dragging ? "rgba(99,102,241,0.08)" : "rgba(13,20,36,0.4)",
          transition: "all 0.3s ease",
        }}
      >
        {uploading ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <div style={{ fontSize: 40 }}>⚙️</div>
            <div style={{ fontSize: 16, fontWeight: 600 }}>Processing document...</div>
            <div style={{ width: 200 }} className="progress-bar">
              <div className="progress-fill" style={{ width: "70%" }} />
            </div>
            <div style={{ fontSize: 13, color: "var(--text-muted)" }}>AI is indexing your content</div>
          </div>
        ) : (
          <>
            <div style={{ fontSize: 48, marginBottom: 12 }}>{dragging ? "🎯" : "📤"}</div>
            <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>
              {dragging ? "Drop it here!" : "Drag & drop your files here"}
            </div>
            <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 12 }}>
              Supports PDF, TXT, DOCX · Max 50MB per file
            </div>
            <button className="btn-secondary" style={{ fontSize: 13 }} onClick={e => e.stopPropagation()}>
              Browse Files
            </button>
          </>
        )}
      </div>

      {/* Search + Filter */}
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <input
          className="input-field"
          placeholder="🔍 Search documents..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ maxWidth: 320 }}
        />
        <div style={{ display: "flex", gap: 8 }}>
          {["All", "PDF", "Recent"].map(f => (
            <button key={f} className="btn-ghost" style={{ fontSize: 13, padding: "8px 14px", border: "1px solid rgba(99,102,241,0.2)", borderRadius: 8 }}>{f}</button>
          ))}
        </div>
      </div>

      {/* Document Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
        {filtered.map((doc, i) => (
          <div key={doc.id} className="doc-card animate-slide-up" style={{ animationDelay: `${i * 0.05}s` }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: `${doc.color}18`, border: `1px solid ${doc.color}33`,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
              }}>{doc.icon}</div>
              <div style={{ textAlign: "right" }}>
                <span className="badge badge-primary" style={{ fontSize: 10 }}>{doc.type}</span>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>{doc.date}</div>
              </div>
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 6, lineHeight: 1.4 }}>{doc.title}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 12 }}>
              {doc.pages} pages · {doc.size}
            </div>
            <div className="progress-bar" style={{ marginBottom: 8 }}>
              <div className="progress-fill" style={{ width: `${doc.progress}%` }} />
            </div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 14 }}>{doc.progress}% completed</div>
            <div style={{ display: "flex", gap: 8 }}>
              <Link href={`/dashboard/chat/${doc.id}`} style={{ flex: 1 }}>
                <button className="btn-primary" style={{ width: "100%", padding: "8px", fontSize: 12, borderRadius: 8 }}>💬 Chat</button>
              </Link>
              <Link href={`/dashboard/quiz/${doc.id}`} style={{ flex: 1 }}>
                <button className="btn-secondary" style={{ width: "100%", padding: "8px", fontSize: 12, borderRadius: 8 }}>🧩 Quiz</button>
              </Link>
              <Link href={`/dashboard/summary/${doc.id}`}>
                <button className="btn-ghost" style={{ padding: "8px 10px", fontSize: 12, border: "1px solid rgba(99,102,241,0.2)", borderRadius: 8 }}>📝</button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
