"use client";
import { useState, use } from "react";

type QuizType = "mcq" | "truefalse";
type QuizState = "config" | "generating" | "taking" | "results";

// ===== SUBJECT QUESTION BANK =====
const SUBJECT_DATA: Record<string, {
  title: string; icon: string; color: string;
  mcq: { id: number; question: string; options: string[]; correct: number; explanation: string }[];
  tf: { id: number; question: string; correct: boolean; explanation: string }[];
}> = {
  // Biology - doc id "1" or "demo"
  "1": {
    title: "Biology: Cell Division", icon: "🧬", color: "#10b981",
    mcq: [
      { id: 1, question: "What is the correct order of phases in Mitosis?", options: ["Metaphase, Prophase, Anaphase, Telophase", "Prophase, Metaphase, Anaphase, Telophase", "Anaphase, Metaphase, Prophase, Telophase", "Telophase, Anaphase, Metaphase, Prophase"], correct: 1, explanation: "The correct order is PMAT: Prophase → Metaphase → Anaphase → Telophase." },
      { id: 2, question: "How many daughter cells are produced by Meiosis?", options: ["2 identical cells", "2 genetically unique cells", "4 identical cells", "4 genetically unique cells"], correct: 3, explanation: "Meiosis produces 4 genetically unique haploid cells through two rounds of division." },
      { id: 3, question: "During which phase does DNA replication occur?", options: ["G1 phase", "S phase", "G2 phase", "M phase"], correct: 1, explanation: "DNA synthesis occurs during the S (Synthesis) phase of interphase." },
      { id: 4, question: "What is crossing over and when does it occur?", options: ["DNA replication in Interphase", "Chromosome exchange in Meiosis I Prophase", "Cell splitting in Cytokinesis", "Spindle formation in Metaphase"], correct: 1, explanation: "Crossing over is the exchange of genetic material between homologous chromosomes during Prophase I of Meiosis." },
      { id: 5, question: "Which structure pulls chromosomes apart during mitosis?", options: ["Nuclear envelope", "Cell membrane", "Mitotic spindle", "Nucleolus"], correct: 2, explanation: "The mitotic spindle, made of microtubules, separates chromosomes during mitosis." },
    ],
    tf: [
      { id: 1, question: "Mitosis is used for sexual reproduction in organisms.", correct: false, explanation: "Mitosis is for growth and repair. Meiosis is for sexual reproduction." },
      { id: 2, question: "The S phase of interphase is when DNA replication occurs.", correct: true, explanation: "S stands for Synthesis — this is when DNA is duplicated." },
      { id: 3, question: "Meiosis produces genetically identical cells.", correct: false, explanation: "Meiosis produces genetically unique cells due to crossing over and independent assortment." },
    ],
  },

  // Physics - doc id "2"
  "2": {
    title: "Physics: Quantum Mechanics", icon: "⚛️", color: "#6366f1",
    mcq: [
      { id: 1, question: "What does the Heisenberg Uncertainty Principle state?", options: ["Energy is always conserved", "You cannot know both position and momentum precisely at the same time", "Light always travels at constant speed", "Electrons orbit nuclei in fixed paths"], correct: 1, explanation: "Heisenberg's principle states Δx·Δp ≥ ħ/2 — the more precisely you know position, the less precisely you know momentum." },
      { id: 2, question: "What is a quantum of light called?", options: ["Neutron", "Proton", "Photon", "Electron"], correct: 2, explanation: "A photon is the quantum (smallest unit) of electromagnetic radiation, including light." },
      { id: 3, question: "What does Schrödinger's equation describe?", options: ["Nuclear fission", "Gravitational fields", "The wave function of a quantum system", "Electromagnetic induction"], correct: 2, explanation: "Schrödinger's equation describes how the quantum state (wave function) of a system evolves over time." },
      { id: 4, question: "What is wave-particle duality?", options: ["Light only behaves as a wave", "Matter only behaves as a particle", "Quantum entities exhibit both wave and particle properties", "Electrons have no mass"], correct: 2, explanation: "Wave-particle duality means quantum objects like electrons and photons exhibit both wave and particle characteristics." },
      { id: 5, question: "What is quantum entanglement?", options: ["Particles slowing down near absolute zero", "A correlation between quantum states of two particles regardless of distance", "The collapse of a wave function", "Energy quantization in atoms"], correct: 1, explanation: "Entanglement means two particles share a quantum state — measuring one instantly affects the other, no matter how far apart." },
    ],
    tf: [
      { id: 1, question: "Electrons exist in definite orbits around the nucleus (like planets).", correct: false, explanation: "Electrons exist in probability clouds called orbitals, not fixed orbits — a key insight of quantum mechanics." },
      { id: 2, question: "The photoelectric effect proved that light has particle-like properties.", correct: true, explanation: "Einstein's explanation of the photoelectric effect showed light comes in quanta (photons), earning him the Nobel Prize." },
      { id: 3, question: "Quantum tunneling allows particles to pass through energy barriers.", correct: true, explanation: "Quantum tunneling is a real phenomenon where particles pass through barriers they classically couldn't overcome." },
    ],
  },

  // History - doc id "3"
  "3": {
    title: "History: World War II", icon: "📜", color: "#f59e0b",
    mcq: [
      { id: 1, question: "When did World War II officially begin?", options: ["1935", "1937", "1939", "1941"], correct: 2, explanation: "WWII began on September 1, 1939, when Nazi Germany invaded Poland, prompting Britain and France to declare war." },
      { id: 2, question: "What was the codename for the Allied invasion of Normandy on June 6, 1944?", options: ["Operation Barbarossa", "Operation Overlord", "Operation Market Garden", "Operation Torch"], correct: 1, explanation: "Operation Overlord was the codename for the D-Day Normandy landings, the largest seaborne invasion in history." },
      { id: 3, question: "Which event brought the United States into World War II?", options: ["Invasion of Poland", "Battle of Britain", "Attack on Pearl Harbor", "Fall of France"], correct: 2, explanation: "Japan's surprise attack on Pearl Harbor, Hawaii on December 7, 1941 led the US to declare war on Japan." },
      { id: 4, question: "What was the Holocaust?", options: ["A naval battle in the Pacific", "The systematic genocide of 6 million Jews by Nazi Germany", "The bombing of Dresden", "The fall of Berlin"], correct: 1, explanation: "The Holocaust was the state-sponsored persecution and murder of six million Jews and millions of others by the Nazi regime." },
      { id: 5, question: "When did World War II end in Europe (V-E Day)?", options: ["May 8, 1945", "August 15, 1945", "September 2, 1945", "April 30, 1945"], correct: 0, explanation: "Victory in Europe Day (V-E Day) was May 8, 1945, marking Germany's unconditional surrender." },
    ],
    tf: [
      { id: 1, question: "The Soviet Union was part of the Allied Powers during WWII.", correct: true, explanation: "After Germany invaded the USSR in 1941 (Operation Barbarossa), the Soviets joined the Allied Powers." },
      { id: 2, question: "Japan surrendered after the conventional Battle of Tokyo.", correct: false, explanation: "Japan surrendered after atomic bombs were dropped on Hiroshima (Aug 6) and Nagasaki (Aug 9), 1945." },
      { id: 3, question: "The Nuremberg Trials were held to prosecute Nazi war criminals.", correct: true, explanation: "The Nuremberg Trials (1945–46) were a series of military tribunals that prosecuted prominent Nazi leaders." },
    ],
  },

  // Mathematics - doc id "4"
  "4": {
    title: "Mathematics: Calculus", icon: "∫", color: "#8b5cf6",
    mcq: [
      { id: 1, question: "What is the derivative of f(x) = x³?", options: ["x²", "3x²", "3x³", "x⁴/4"], correct: 1, explanation: "Using the power rule: d/dx(xⁿ) = nxⁿ⁻¹, so d/dx(x³) = 3x²." },
      { id: 2, question: "What does the integral ∫f(x)dx represent geometrically?", options: ["The slope of f(x)", "The area under the curve of f(x)", "The maximum value of f(x)", "The rate of change of f(x)"], correct: 1, explanation: "The definite integral represents the area under the curve f(x) between two limits on the x-axis." },
      { id: 3, question: "What is the Fundamental Theorem of Calculus?", options: ["Every function has a derivative", "Differentiation and integration are inverse operations", "All continuous functions are differentiable", "Limits always exist"], correct: 1, explanation: "The Fundamental Theorem of Calculus states that differentiation and integration are inverse processes of each other." },
      { id: 4, question: "What is the derivative of sin(x)?", options: ["-sin(x)", "cos(x)", "-cos(x)", "tan(x)"], correct: 1, explanation: "The derivative of sin(x) is cos(x). This is a standard trigonometric derivative." },
      { id: 5, question: "A function has a local maximum when its derivative:", options: ["Equals 1", "Is undefined", "Changes from positive to negative", "Changes from negative to positive"], correct: 2, explanation: "A local maximum occurs where f'(x) changes from positive (increasing) to negative (decreasing), meaning f'(x) = 0 at that point." },
    ],
    tf: [
      { id: 1, question: "The derivative of a constant is 1.", correct: false, explanation: "The derivative of any constant is 0, because a constant has no rate of change." },
      { id: 2, question: "Integration and differentiation are inverse operations.", correct: true, explanation: "This is exactly what the Fundamental Theorem of Calculus states — they undo each other." },
      { id: 3, question: "A function must be continuous to be differentiable.", correct: true, explanation: "Differentiability implies continuity — if a function has a derivative at a point, it must be continuous there." },
    ],
  },

  // Chemistry - doc id "5"
  "5": {
    title: "Chemistry: Organic Reactions", icon: "⚗️", color: "#06b6d4",
    mcq: [
      { id: 1, question: "What type of reaction involves the addition of a halogen across a C=C double bond?", options: ["Substitution", "Elimination", "Addition", "Oxidation"], correct: 2, explanation: "Electrophilic addition reactions occur when halogens (like Br₂) add across carbon-carbon double bonds in alkenes." },
      { id: 2, question: "Which functional group characterizes an alcohol?", options: ["-COOH", "-NH₂", "-OH", "-CHO"], correct: 2, explanation: "Alcohols are characterized by the hydroxyl group (-OH) attached to a carbon atom." },
      { id: 3, question: "What is a catalyst in a chemical reaction?", options: ["A product of the reaction", "A substance that speeds up the reaction without being consumed", "A reactant that is fully consumed", "An inhibitor that slows the reaction"], correct: 1, explanation: "A catalyst increases reaction rate by providing an alternative pathway with lower activation energy, without being consumed." },
      { id: 4, question: "What is the IUPAC name for CH₃CH₂OH?", options: ["Methanol", "Propanol", "Ethanol", "Butanol"], correct: 2, explanation: "CH₃CH₂OH has 2 carbons with a hydroxyl group, making it Ethanol (ethyl alcohol)." },
      { id: 5, question: "What type of bond is found between carbon atoms in benzene?", options: ["Pure single bonds", "Pure double bonds", "Alternating single and double bonds", "Delocalized π bonds"], correct: 3, explanation: "Benzene has delocalized π electrons spread across all 6 carbons, making it more stable than expected (resonance stabilization)." },
    ],
    tf: [
      { id: 1, question: "Alkenes contain at least one carbon-carbon double bond.", correct: true, explanation: "By definition, alkenes are hydrocarbons with one or more C=C double bonds." },
      { id: 2, question: "Acids always have a pH greater than 7.", correct: false, explanation: "Acids have a pH less than 7. pH > 7 indicates a base, and pH = 7 is neutral." },
      { id: 3, question: "Oxidation involves the loss of electrons.", correct: true, explanation: "OIL RIG — Oxidation Is Loss (of electrons), Reduction Is Gain (of electrons)." },
    ],
  },

  // Economics - doc id "6"
  "6": {
    title: "Economics: Macroeconomics", icon: "📊", color: "#ec4899",
    mcq: [
      { id: 1, question: "What does GDP stand for?", options: ["Gross Domestic Product", "General Demand Price", "Gross Deficit Payment", "Government Direct Payment"], correct: 0, explanation: "GDP (Gross Domestic Product) measures the total monetary value of all goods and services produced within a country in a given period." },
      { id: 2, question: "What happens to demand when the price of a good falls (law of demand)?", options: ["Demand decreases", "Demand stays the same", "Demand increases", "Supply increases"], correct: 2, explanation: "According to the Law of Demand, there is an inverse relationship — when price falls, quantity demanded rises, ceteris paribus." },
      { id: 3, question: "What is inflation?", options: ["A decrease in the money supply", "A general rise in price levels over time", "An increase in employment", "A reduction in government spending"], correct: 1, explanation: "Inflation is the rate at which the general level of prices for goods and services rises, eroding purchasing power." },
      { id: 4, question: "Which policy tool does a central bank use to control inflation?", options: ["Fiscal policy", "Trade policy", "Monetary policy (interest rates)", "Supply-side policy"], correct: 2, explanation: "Central banks use monetary policy — mainly adjusting interest rates — to control inflation and stabilize the economy." },
      { id: 5, question: "What is the Phillips Curve relationship?", options: ["Between GDP and inflation", "Between unemployment and inflation (inverse)", "Between taxes and growth", "Between trade and employment"], correct: 1, explanation: "The Phillips Curve shows an inverse relationship between unemployment and inflation — lower unemployment tends to cause higher inflation." },
    ],
    tf: [
      { id: 1, question: "When government spending exceeds tax revenue, it creates a budget surplus.", correct: false, explanation: "When spending exceeds revenue, it creates a budget deficit, not a surplus. A surplus occurs when revenue exceeds spending." },
      { id: 2, question: "Quantitative easing involves a central bank buying assets to increase money supply.", correct: true, explanation: "QE is when a central bank purchases securities to inject liquidity into the economy, increasing the money supply." },
      { id: 3, question: "A recession is defined as two consecutive quarters of negative GDP growth.", correct: true, explanation: "The technical definition of a recession is two consecutive quarters (6 months) of negative GDP growth." },
    ],
  },
};

// Fallback/demo uses Biology
const DEFAULT_ID = "1";

export default function QuizPage({ params }: { params: Promise<{ docId: string }> }) {
  const { docId } = use(params);
  const subjectId = SUBJECT_DATA[docId] ? docId : DEFAULT_ID;
  const subject = SUBJECT_DATA[subjectId];

  const [quizState, setQuizState] = useState<QuizState>("config");
  const [quizType, setQuizType] = useState<QuizType>("mcq");
  const [numQ, setNumQ] = useState(5);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number | boolean>>({});
  const [submitted, setSubmitted] = useState<Record<number, boolean>>({});

  const questions = quizType === "mcq" ? subject.mcq.slice(0, numQ) : subject.tf;
  const totalQ = questions.length;

  const startQuiz = async () => {
    setQuizState("generating");
    await new Promise(r => setTimeout(r, 2200));
    setQuizState("taking");
    setCurrentQ(0);
    setAnswers({});
    setSubmitted({});
  };

  const selectAnswer = (ans: number | boolean) => {
    if (submitted[currentQ]) return;
    setAnswers(prev => ({ ...prev, [currentQ]: ans }));
  };

  const submitAnswer = () => {
    setSubmitted(prev => ({ ...prev, [currentQ]: true }));
  };

  const calcScore = () => {
    let correct = 0;
    questions.forEach((q, i) => {
      if (quizType === "mcq" && answers[i] === (q as typeof subject.mcq[0]).correct) correct++;
      if (quizType === "truefalse" && answers[i] === (q as typeof subject.tf[0]).correct) correct++;
    });
    return Math.round((correct / totalQ) * 100);
  };

  // ===== CONFIG SCREEN =====
  if (quizState === "config") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 700 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, fontFamily: "Outfit, sans-serif", marginBottom: 4 }}>🧩 Quiz Generator</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>AI-generated questions tailored to your document</p>
        </div>

        {/* Source doc */}
        <div style={{ background: "rgba(13,20,36,0.6)", border: "1px solid rgba(99,102,241,0.15)", borderRadius: 16, padding: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>📄 Source Document</h3>
          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", background: `${subject.color}12`, borderRadius: 12, border: `1px solid ${subject.color}30` }}>
            <span style={{ fontSize: 28 }}>{subject.icon}</span>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700 }}>{subject.title}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{subject.mcq.length} MCQ · {subject.tf.length} True/False · AI-indexed</div>
            </div>
            <span className="badge badge-green" style={{ marginLeft: "auto" }}>✓ Ready</span>
          </div>
        </div>

        {/* Config */}
        <div style={{ background: "rgba(13,20,36,0.6)", border: "1px solid rgba(99,102,241,0.15)", borderRadius: 16, padding: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 18 }}>⚙️ Quiz Configuration</h3>

          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: 10 }}>Question Type</label>
            <div style={{ display: "flex", gap: 10 }}>
              {([["mcq", "🔘 Multiple Choice"], ["truefalse", "✅ True / False"]] as const).map(([val, label]) => (
                <button key={val} onClick={() => setQuizType(val)} style={{
                  flex: 1, padding: "14px 10px", borderRadius: 12, cursor: "pointer",
                  border: quizType === val ? `2px solid ${subject.color}` : "1px solid rgba(99,102,241,0.2)",
                  background: quizType === val ? `${subject.color}18` : "rgba(13,20,36,0.4)",
                  transition: "all 0.2s", fontSize: 14, fontWeight: 600,
                  color: quizType === val ? subject.color : "var(--text-secondary)",
                }}>{label}</button>
              ))}
            </div>
          </div>

          {quizType === "mcq" && (
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: 10 }}>
                Number of Questions: <span style={{ color: subject.color }}>{numQ}</span>
              </label>
              <input type="range" min={3} max={subject.mcq.length} value={numQ}
                onChange={e => setNumQ(Number(e.target.value))}
                style={{ width: "100%", accentColor: subject.color }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>
                <span>3</span><span>{subject.mcq.length}</span>
              </div>
            </div>
          )}
        </div>

        <button className="btn-primary" onClick={startQuiz}
          style={{ padding: "16px", fontSize: 16, borderRadius: 14, background: `linear-gradient(135deg, ${subject.color}, #8b5cf6)` }}>
          ✨ Start Quiz →
        </button>
      </div>
    );
  }

  // ===== GENERATING SCREEN =====
  if (quizState === "generating") {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "60vh", gap: 24 }}>
        <div style={{ fontSize: 64 }}>{subject.icon}</div>
        <h2 style={{ fontSize: 22, fontWeight: 700, fontFamily: "Outfit, sans-serif" }}>Generating {subject.title} Quiz...</h2>
        <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>Analyzing content and crafting personalized questions</p>
        <div style={{ width: 300 }} className="progress-bar">
          <div className="progress-fill" style={{ width: "75%", background: `linear-gradient(90deg, ${subject.color}, #8b5cf6)` }} />
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 13, color: "var(--text-muted)" }}>
          <span>✓ Scanning {subject.title}</span>
          <span style={{ color: subject.color }}>⏳ Building questions...</span>
        </div>
      </div>
    );
  }

  // ===== RESULTS SCREEN =====
  if (quizState === "results") {
    const score = calcScore();
    const correctCount = Math.round(score / 100 * totalQ);
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, maxWidth: 600, margin: "0 auto" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 72, marginBottom: 12 }}>
            {score >= 80 ? "🏆" : score >= 60 ? "📈" : "💪"}
          </div>
          <h2 style={{ fontSize: 32, fontWeight: 900, fontFamily: "Outfit, sans-serif", marginBottom: 4 }}>Quiz Complete!</h2>
          <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 12 }}>{subject.icon} {subject.title}</div>
          <div style={{ fontSize: 64, fontWeight: 900, color: score >= 80 ? "#10b981" : score >= 60 ? "#f59e0b" : "#ef4444", fontFamily: "Outfit, sans-serif" }}>{score}%</div>
          <div style={{ fontSize: 16, color: "var(--text-secondary)", marginTop: 8 }}>
            {score >= 80 ? "Excellent! You've mastered this topic! 🌟" : score >= 60 ? "Good effort! Review the weak areas and retry." : "Keep studying! You'll improve with practice. 💪"}
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, width: "100%" }}>
          {[
            { label: "Score", val: `${score}%`, icon: "🎯", color: subject.color },
            { label: "Correct", val: `${correctCount}/${totalQ}`, icon: "✅", color: "#10b981" },
            { label: "Wrong", val: `${totalQ - correctCount}/${totalQ}`, icon: "❌", color: "#ef4444" },
          ].map(s => (
            <div key={s.label} className="stat-card" style={{ textAlign: "center" }}>
              <div style={{ fontSize: 24 }}>{s.icon}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: s.color, fontFamily: "Outfit, sans-serif" }}>{s.val}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{s.label}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <button className="btn-secondary" onClick={() => setQuizState("config")}>⚙️ New Quiz</button>
          <button className="btn-primary" onClick={() => { setQuizState("taking"); setCurrentQ(0); setAnswers({}); setSubmitted({}); }}
            style={{ background: `linear-gradient(135deg, ${subject.color}, #8b5cf6)` }}>
            🔄 Retry
          </button>
        </div>
      </div>
    );
  }

  // ===== QUIZ TAKING SCREEN =====
  const q = questions[currentQ];
  const isMCQ = quizType === "mcq";
  const mcqQ = q as typeof subject.mcq[0];
  const tfQ = q as typeof subject.tf[0];
  const isSubmitted = submitted[currentQ];
  const userAnswer = answers[currentQ];

  return (
    <div style={{ maxWidth: 700, margin: "0 auto" }}>
      {/* Header info */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 20 }}>{subject.icon}</span>
          <span style={{ fontSize: 14, fontWeight: 600, color: subject.color }}>{subject.title}</span>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <span className="badge badge-primary">{isMCQ ? "MCQ" : "True/False"}</span>
          <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Q{currentQ + 1}/{totalQ}</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="progress-bar" style={{ marginBottom: 28 }}>
        <div className="progress-fill" style={{
          width: `${((currentQ + 1) / totalQ) * 100}%`,
          background: `linear-gradient(90deg, ${subject.color}, #8b5cf6)`,
        }} />
      </div>

      {/* Question card */}
      <div style={{ background: "rgba(13,20,36,0.6)", border: "1px solid rgba(99,102,241,0.15)", borderRadius: 16, padding: "28px", marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 10,
            background: `linear-gradient(135deg, ${subject.color}, #8b5cf6)`,
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: "white",
          }}>Q{currentQ + 1}</div>
          <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{subject.title}</span>
        </div>

        <p style={{ fontSize: 18, fontWeight: 600, lineHeight: 1.6, marginBottom: 24 }}>{q.question}</p>

        {isMCQ ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {mcqQ.options.map((opt, i) => {
              let cls = "quiz-option";
              if (isSubmitted) {
                if (i === mcqQ.correct) cls += " correct";
                else if (userAnswer === i) cls += " wrong";
              } else if (userAnswer === i) cls += " selected";
              return (
                <button key={i} className={cls} onClick={() => selectAnswer(i)}>
                  <span style={{ fontWeight: 700, marginRight: 10, color: "var(--text-muted)" }}>{String.fromCharCode(65 + i)}.</span>
                  {opt}
                </button>
              );
            })}
          </div>
        ) : (
          <div style={{ display: "flex", gap: 16 }}>
            {([true, false] as const).map(val => {
              let cls = "quiz-option";
              if (isSubmitted) {
                if (val === tfQ.correct) cls += " correct";
                else if (userAnswer === val) cls += " wrong";
              } else if (userAnswer === val) cls += " selected";
              return (
                <button key={String(val)} className={cls} onClick={() => selectAnswer(val)}
                  style={{ flex: 1, textAlign: "center", fontSize: 18, fontWeight: 700 }}>
                  {val ? "✅ True" : "❌ False"}
                </button>
              );
            })}
          </div>
        )}

        {/* Explanation */}
        {isSubmitted && (
          <div style={{
            marginTop: 18, padding: "14px 16px", borderRadius: 10,
            background: `${subject.color}10`, border: `1px solid ${subject.color}25`,
            fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.7,
          }}>
            💡 <strong style={{ color: subject.color }}>Explanation:</strong>{" "}
            {isMCQ ? mcqQ.explanation : tfQ.explanation}
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div style={{ display: "flex", gap: 12 }}>
        {!isSubmitted ? (
          <button className="btn-primary" onClick={submitAnswer} disabled={userAnswer === undefined}
            style={{ flex: 1, padding: "14px", fontSize: 15, opacity: userAnswer === undefined ? 0.5 : 1, background: `linear-gradient(135deg, ${subject.color}, #8b5cf6)` }}>
            Submit Answer
          </button>
        ) : currentQ < totalQ - 1 ? (
          <button className="btn-primary" onClick={() => setCurrentQ(currentQ + 1)}
            style={{ flex: 1, padding: "14px", fontSize: 15, background: `linear-gradient(135deg, ${subject.color}, #8b5cf6)` }}>
            Next Question →
          </button>
        ) : (
          <button className="btn-primary" onClick={() => setQuizState("results")}
            style={{ flex: 1, padding: "14px", fontSize: 15, background: `linear-gradient(135deg, ${subject.color}, #8b5cf6)` }}>
            🏆 View Results
          </button>
        )}
        <button className="btn-secondary" onClick={() => setQuizState("config")} style={{ padding: "14px 20px" }}>✕ Quit</button>
      </div>
    </div>
  );
}
