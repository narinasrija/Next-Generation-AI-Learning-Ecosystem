"use client";
import { useState, useRef, useEffect, use } from "react";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations?: string[];
  timestamp: Date;
};

const DOC_CONTEXT = {
  demo: { title: "Biology Chapter 7 - Cell Division", icon: "🧬", pages: 24 },
  "1": { title: "Biology Chapter 7 - Cell Division", icon: "🧬", pages: 24 },
  "2": { title: "Physics: Quantum Mechanics", icon: "⚛️", pages: 48 },
  "3": { title: "History: World War II", icon: "📜", pages: 36 },
};

const INITIAL_MESSAGES: Message[] = [
  {
    id: "1",
    role: "assistant",
    content: "👋 Hello! I'm your AI learning assistant. I've analyzed your document and I'm ready to help you understand any concept, answer questions, or create study notes. What would you like to explore?",
    citations: [],
    timestamp: new Date(),
  }
];

const SUGGESTED = [
  "Summarize the key concepts",
  "Explain the main topics in simple terms",
  "What are the most important points?",
  "Create a study guide for this material",
];

const AI_RESPONSES: Record<string, { content: string; citations: string[] }> = {
  default: {
    content: "That's a great question! Based on the document content, here's what I found:\n\n**Key Points:**\n• The material covers fundamental concepts that build upon each other\n• There are several important definitions and frameworks to understand\n• Real-world applications are demonstrated throughout\n\nThe document emphasizes that understanding the underlying principles is essential before moving to advanced topics. Would you like me to elaborate on any specific section?",
    citations: ["Page 3, Section 1.2", "Page 7, Key Concepts"],
  },
  summarize: {
    content: "## Document Summary\n\n**Overview:** This document covers essential concepts across multiple chapters.\n\n**Chapter Highlights:**\n1. **Introduction** - Core definitions and foundational knowledge\n2. **Main Concepts** - Detailed exploration with diagrams and examples  \n3. **Applications** - Real-world scenarios and problem-solving\n4. **Review** - Practice questions and key takeaways\n\n**Most Important Concepts:**\n- Fundamental principles explained with clarity\n- Step-by-step processes for complex topics\n- Connections to related fields of study\n\n💡 *Tip: Focus on Chapters 2 & 3 for your exam preparation.*",
    citations: ["Page 1-5", "Page 8-15", "Page 20-24"],
  },
};

export default function ChatPage({ params }: { params: Promise<{ docId: string }> }) {
  const { docId } = use(params);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const doc = DOC_CONTEXT[docId as keyof typeof DOC_CONTEXT] || DOC_CONTEXT.demo;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = async (text?: string) => {
    const msg = text || input;
    if (!msg.trim()) return;
    setInput("");

    const userMsg: Message = { id: Date.now().toString(), role: "user", content: msg, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    await new Promise(r => setTimeout(r, 1500 + Math.random() * 1000));
    setIsTyping(false);

    const key = msg.toLowerCase().includes("summar") ? "summarize" : "default";
    const resp = AI_RESPONSES[key];
    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: resp.content,
      citations: resp.citations,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, aiMsg]);
  };

  const formatContent = (text: string) => {
    return text
      .replace(/## (.+)/g, '<h3 style="font-size:16px;font-weight:700;margin:12px 0 8px;color:#a5b4fc">$1</h3>')
      .replace(/\*\*(.+?)\*\*/g, '<strong style="color:var(--text-primary)">$1</strong>')
      .replace(/^• (.+)/gm, '<div style="display:flex;gap:8px;margin:4px 0"><span style="color:#6366f1">•</span><span>$1</span></div>')
      .replace(/^\d+\. \*\*(.+?)\*\* - (.+)/gm, '<div style="margin:6px 0"><strong style="color:#a5b4fc">$1</strong> — $2</div>')
      .replace(/💡 \*(.+)\*/g, '<div style="background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.3);border-radius:8px;padding:8px 12px;margin-top:12px;font-size:12px;color:#fcd34d">💡 $1</div>')
      .replace(/\n/g, "<br>");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 140px)" }}>
      {/* Header */}
      <div style={{
        display: "flex", alignItems: "center", gap: 14, marginBottom: 20,
        padding: "16px 20px", background: "rgba(13,20,36,0.6)", borderRadius: 14,
        border: "1px solid rgba(99,102,241,0.15)",
      }}>
        <div style={{ fontSize: 28 }}>{doc.icon}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 700 }}>{doc.title}</div>
          <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{doc.pages} pages · AI-indexed · Citation-backed responses</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <span className="badge badge-green">🟢 AI Ready</span>
          <span className="badge badge-cyan">RAG Enabled</span>
        </div>
      </div>

      {/* Messages */}
      <div style={{
        flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 16,
        padding: "4px 4px 20px",
      }}>
        {messages.map(msg => (
          <div key={msg.id} style={{ display: "flex", flexDirection: "column", alignItems: msg.role === "user" ? "flex-end" : "flex-start" }}>
            {msg.role === "assistant" && (
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: "linear-gradient(135deg, #6366f1, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🤖</div>
                <span style={{ fontSize: 12, fontWeight: 600, color: "#a5b4fc" }}>LearnSphere AI</span>
                <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
              </div>
            )}
            <div className={msg.role === "user" ? "chat-bubble-user" : "chat-bubble-ai"}
              dangerouslySetInnerHTML={{ __html: formatContent(msg.content) }}
              style={{ fontSize: 14, lineHeight: 1.6 }}
            />
            {msg.citations && msg.citations.length > 0 && (
              <div style={{ display: "flex", gap: 6, marginTop: 6, flexWrap: "wrap" }}>
                {msg.citations.map(c => (
                  <span key={c} style={{
                    fontSize: 11, padding: "3px 8px", borderRadius: 6,
                    background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.2)",
                    color: "#a5b4fc",
                  }}>📌 {c}</span>
                ))}
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: "linear-gradient(135deg, #6366f1, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🤖</div>
            <div className="chat-bubble-ai" style={{ display: "flex", gap: 6, alignItems: "center", padding: "12px 16px" }}>
              <div className="typing-dot" />
              <div className="typing-dot" />
              <div className="typing-dot" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {messages.length === 1 && (
        <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
          {SUGGESTED.map(s => (
            <button key={s} onClick={() => sendMessage(s)} style={{
              background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.25)",
              borderRadius: 20, padding: "6px 14px", fontSize: 12, color: "#a5b4fc",
              cursor: "pointer", transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(99,102,241,0.2)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(99,102,241,0.1)"; }}
            >{s}</button>
          ))}
        </div>
      )}

      {/* Input */}
      <div style={{
        display: "flex", gap: 10, padding: "14px", alignItems: "center",
        background: "rgba(13,20,36,0.8)", borderRadius: 14,
        border: "1px solid rgba(99,102,241,0.2)",
        backdropFilter: "blur(12px)",
      }}>
        <input
          className="input-field"
          placeholder="Ask anything about your document..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && !e.shiftKey && sendMessage()}
          style={{ flex: 1, border: "none", background: "transparent", padding: "8px 4px" }}
        />
        <button
          onClick={() => sendMessage()}
          disabled={!input.trim() || isTyping}
          className="btn-primary"
          style={{ padding: "10px 20px", borderRadius: 10, fontSize: 14, opacity: (!input.trim() || isTyping) ? 0.5 : 1 }}
        >
          Send ↑
        </button>
      </div>
    </div>
  );
}
