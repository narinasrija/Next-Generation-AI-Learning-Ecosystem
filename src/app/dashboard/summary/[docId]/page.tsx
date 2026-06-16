"use client";
import { useState, use } from "react";

const SUMMARY_DATA = {
  overview: "This document provides a comprehensive exploration of cell division mechanisms, covering both mitosis and meiosis processes. The material is fundamental for understanding genetics, growth, and reproduction in living organisms.",
  keyPoints: [
    "Cell cycle consists of Interphase (G1, S, G2) and Mitotic phase",
    "Mitosis produces 2 identical daughter cells for growth and repair",
    "Meiosis produces 4 genetically unique cells for sexual reproduction",
    "Chromosomes condense and become visible during prophase",
    "Spindle fibers attach to centromeres at kinetochores",
    "Cytokinesis divides the cytoplasm after nuclear division",
  ],
  chapters: [
    {
      title: "Chapter 1: Introduction to Cell Division",
      pages: "1-6",
      summary: "Covers the fundamental importance of cell division in life processes, including growth, repair, and reproduction. Introduces the cell cycle model with its major phases.",
      difficulty: "Easy",
      keyTerms: ["Cell cycle", "Interphase", "Mitosis", "Cytokinesis"],
    },
    {
      title: "Chapter 2: Mitosis in Detail",
      pages: "7-14",
      summary: "Deep dive into the 4 stages of mitosis: Prophase, Metaphase, Anaphase, and Telophase. Each stage is explained with diagrams and molecular events.",
      difficulty: "Medium",
      keyTerms: ["Prophase", "Metaphase", "Anaphase", "Telophase", "Spindle apparatus"],
    },
    {
      title: "Chapter 3: Meiosis & Genetic Variation",
      pages: "15-20",
      summary: "Explains meiosis I and II, crossing over events, and how genetic diversity is achieved through independent assortment and recombination.",
      difficulty: "Hard",
      keyTerms: ["Meiosis I", "Crossing over", "Synapsis", "Genetic recombination"],
    },
    {
      title: "Chapter 4: Applications & Disorders",
      pages: "21-24",
      summary: "Discusses cell division errors leading to cancer, chromosomal abnormalities, and therapeutic applications including cancer treatments.",
      difficulty: "Medium",
      keyTerms: ["Cancer", "Chromosome abnormalities", "Tumor suppressor genes"],
    },
  ],
};

const DIFF_COLORS: Record<string, string> = {
  Easy: "#10b981", Medium: "#f59e0b", Hard: "#ef4444"
};

export default function SummaryPage({ params }: { params: Promise<{ docId: string }> }) {
  const { docId } = use(params);
  const [activeTab, setActiveTab] = useState<"overview" | "chapters" | "keypoints" | "flashcards">("overview");
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(true);

  const handleGenerate = async () => {
    setGenerating(true);
    await new Promise(r => setTimeout(r, 2000));
    setGenerating(false);
    setGenerated(true);
  };

  const TABS = [
    { key: "overview", label: "📋 Overview" },
    { key: "chapters", label: "📖 By Chapter" },
    { key: "keypoints", label: "💡 Key Points" },
    { key: "flashcards", label: "🃏 Flashcards" },
  ];

  const [currentCard, setCurrentCard] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const FLASHCARDS = [
    { front: "What are the 4 stages of Mitosis?", back: "Prophase, Metaphase, Anaphase, Telophase (PMAT)" },
    { front: "What is the difference between Mitosis and Meiosis?", back: "Mitosis: 2 identical cells for growth. Meiosis: 4 unique cells for reproduction." },
    { front: "What is Crossing Over?", back: "Exchange of genetic material between homologous chromosomes during Meiosis I, increasing genetic diversity." },
    { front: "What happens during Interphase?", back: "Cell grows (G1), DNA replicates (S phase), and prepares for division (G2)" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, fontFamily: "Outfit, sans-serif", marginBottom: 4 }}>📝 AI Summary</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>Biology Chapter 7 - Cell Division · 24 pages</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn-secondary" style={{ fontSize: 13 }}>⬇️ Export PDF</button>
          <button className="btn-primary" onClick={handleGenerate} disabled={generating} style={{ fontSize: 13 }}>
            {generating ? "⚙️ Generating..." : "✨ Regenerate"}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, background: "rgba(13,20,36,0.6)", padding: 6, borderRadius: 12, border: "1px solid rgba(99,102,241,0.15)", width: "fit-content" }}>
        {TABS.map(t => (
          <button key={t.key} onClick={() => setActiveTab(t.key as typeof activeTab)} style={{
            padding: "8px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600,
            border: "none", cursor: "pointer", transition: "all 0.2s",
            background: activeTab === t.key ? "linear-gradient(135deg, #6366f1, #8b5cf6)" : "transparent",
            color: activeTab === t.key ? "white" : "var(--text-secondary)",
            boxShadow: activeTab === t.key ? "0 4px 12px rgba(99,102,241,0.4)" : "none",
          }}>{t.label}</button>
        ))}
      </div>

      {/* Content */}
      {activeTab === "overview" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ background: "rgba(13,20,36,0.6)", border: "1px solid rgba(99,102,241,0.15)", borderRadius: 16, padding: "24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, #6366f1, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🤖</div>
              <span style={{ fontSize: 14, fontWeight: 700, color: "#a5b4fc" }}>AI-Generated Overview</span>
              <span className="badge badge-green" style={{ fontSize: 10 }}>✨ Powered by Gemini</span>
            </div>
            <p style={{ fontSize: 15, lineHeight: 1.8, color: "var(--text-secondary)" }}>{SUMMARY_DATA.overview}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {[
              { label: "Total Pages", val: "24", icon: "📄", color: "#6366f1" },
              { label: "Reading Time", val: "~45 min", icon: "⏱️", color: "#10b981" },
              { label: "Key Terms", val: "18", icon: "🏷️", color: "#f59e0b" },
            ].map(s => (
              <div key={s.label} className="stat-card" style={{ textAlign: "center" }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
                <div style={{ fontSize: 24, fontWeight: 800, color: s.color, fontFamily: "Outfit, sans-serif" }}>{s.val}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "chapters" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {SUMMARY_DATA.chapters.map((ch, i) => (
            <div key={i} style={{ background: "rgba(13,20,36,0.6)", border: "1px solid rgba(99,102,241,0.15)", borderRadius: 16, padding: "22px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{ch.title}</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Pages {ch.pages}</div>
                </div>
                <span style={{ padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600, background: `${DIFF_COLORS[ch.difficulty]}22`, color: DIFF_COLORS[ch.difficulty], border: `1px solid ${DIFF_COLORS[ch.difficulty]}44` }}>
                  {ch.difficulty}
                </span>
              </div>
              <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 14 }}>{ch.summary}</p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {ch.keyTerms.map(t => <span key={t} className="badge badge-primary" style={{ fontSize: 11 }}>🏷️ {t}</span>)}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "keypoints" && (
        <div style={{ background: "rgba(13,20,36,0.6)", border: "1px solid rgba(99,102,241,0.15)", borderRadius: 16, padding: "24px" }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, color: "#a5b4fc" }}>💡 Key Points to Remember</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {SUMMARY_DATA.keyPoints.map((p, i) => (
              <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start", padding: "14px 16px", background: "rgba(99,102,241,0.06)", border: "1px solid rgba(99,102,241,0.12)", borderRadius: 10 }}>
                <div style={{ width: 24, height: 24, borderRadius: "50%", background: "linear-gradient(135deg, #6366f1, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{i + 1}</div>
                <span style={{ fontSize: 14, lineHeight: 1.6 }}>{p}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "flashcards" && (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
          <div style={{ fontSize: 13, color: "var(--text-muted)" }}>Card {currentCard + 1} of {FLASHCARDS.length} · Click to flip</div>
          <div
            onClick={() => setFlipped(!flipped)}
            style={{
              width: "100%", maxWidth: 500, height: 220,
              cursor: "pointer", position: "relative",
              perspective: "1000px",
            }}
          >
            <div style={{
              width: "100%", height: "100%",
              transition: "transform 0.6s",
              transformStyle: "preserve-3d",
              transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
              position: "relative",
            }}>
              {/* Front */}
              <div style={{
                position: "absolute", inset: 0, backfaceVisibility: "hidden",
                background: "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1))",
                border: "1px solid rgba(99,102,241,0.3)", borderRadius: 20,
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 32,
              }}>
                <div style={{ fontSize: 13, color: "#a5b4fc", marginBottom: 16, fontWeight: 600 }}>QUESTION</div>
                <div style={{ fontSize: 18, fontWeight: 700, textAlign: "center", lineHeight: 1.5 }}>{FLASHCARDS[currentCard].front}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 20 }}>Click to reveal answer</div>
              </div>
              {/* Back */}
              <div style={{
                position: "absolute", inset: 0, backfaceVisibility: "hidden",
                background: "linear-gradient(135deg, rgba(16,185,129,0.15), rgba(6,182,212,0.1))",
                border: "1px solid rgba(16,185,129,0.3)", borderRadius: 20,
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 32,
                transform: "rotateY(180deg)",
              }}>
                <div style={{ fontSize: 13, color: "#6ee7b7", marginBottom: 16, fontWeight: 600 }}>ANSWER</div>
                <div style={{ fontSize: 17, fontWeight: 600, textAlign: "center", lineHeight: 1.6 }}>{FLASHCARDS[currentCard].back}</div>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <button className="btn-secondary" onClick={() => { setCurrentCard(Math.max(0, currentCard - 1)); setFlipped(false); }} disabled={currentCard === 0}>← Previous</button>
            <button className="btn-primary" onClick={() => { setCurrentCard(Math.min(FLASHCARDS.length - 1, currentCard + 1)); setFlipped(false); }} disabled={currentCard === FLASHCARDS.length - 1}>Next →</button>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {FLASHCARDS.map((_, i) => (
              <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: i === currentCard ? "#6366f1" : "rgba(255,255,255,0.15)", cursor: "pointer", transition: "all 0.2s" }} onClick={() => { setCurrentCard(i); setFlipped(false); }} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
