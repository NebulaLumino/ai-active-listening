"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

export default function ActiveListeningPage() {
  const [form, setForm] = useState({
    conversationType: "",
    speakerType: "",
    emotionalState: "",
    yourRole: "",
    difficultyLevel: "",
    goal: "",
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input: `**Conversation Type:** ${form.conversationType || "Not specified"}
**Speaker Type:** ${form.speakerType || "Not specified"}
**Their Emotional State:** ${form.emotionalState || "Not specified"}
**Your Role:** ${form.yourRole || "Not specified"}
**Difficulty Level:** ${form.difficultyLevel || "Not specified"}
**Your Listening Goal:** ${form.goal || "Not specified"}`,
          options: {},
        }),
      });
      if (!res.ok) throw new Error("Generation failed");
      const data = await res.json();
      setOutput(data.output || "");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen text-white" style={{ background: "linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #0a0a0a 100%)" }}>
      <header className="border-b px-6 py-5" style={{ borderColor: "hsl(180, 70%, 45%, 0.3)", backgroundColor: "rgba(0,0,0,0.3)" }}>
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold" style={{ color: "hsl(180, 70%, 45%)" }}>👂 Active Listening Coach</h1>
          <p className="text-gray-400 text-sm mt-1">Techniques and reflective response scripts for deeper, more empathetic conversations</p>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <form onSubmit={handleSubmit} className="space-y-5 p-6 rounded-2xl border" style={{ backgroundColor: "rgba(15,15,15,0.8)", borderColor: "rgba(255,255,255,0.08)" }}>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(180, 70%, 45%)" }}>Conversation Type *</label>
                <select name="conversationType" value={form.conversationType} onChange={handleChange} required className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500/60">
                  <option value="">Select type</option>
                  <option value=" venting">Venting / Emotional Release</option>
                  <option value="advice-seeking">Advice-Seeking</option>
                  <option value="problem-solving">Problem-Solving Discussion</option>
                  <option value="check-in">Well-Being Check-In</option>
                  <option value="conflict">Conflict / Disagreement</option>
                  <option value="grief-loss">Grief or Loss</option>
                  <option value="daily-catch-up">Daily Catch-Up</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(180, 70%, 45%)" }}>Who You Are Listening To *</label>
                <select name="speakerType" value={form.speakerType} onChange={handleChange} required className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500/60">
                  <option value="">Select</option>
                  <option value="close-friend">Close Friend or Partner</option>
                  <option value="acquaintance">Acquaintance or Colleague</option>
                  <option value="family">Family Member</option>
                  <option value="client">Client or Customer</option>
                  <option value="employee">Employee or Direct Report</option>
                  <option value="stranger">Someone You Just Met</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(180, 70%, 45%)" }}>Their Emotional State</label>
                <select name="emotionalState" value={form.emotionalState} onChange={handleChange} className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500/60">
                  <option value="">Select</option>
                  <option value="calm">Calm and Rational</option>
                  <option value="frustrated">Frustrated or Annoyed</option>
                  <option value="sad">Sad or Grieving</option>
                  <option value="anxious">Anxious or Worried</option>
                  <option value="angry">Angry or Upset</option>
                  <option value="excited">Excited or Happy</option>
                  <option value="conflicted">Conflicted or Confused</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(180, 70%, 45%)" }}>Your Role in This Conversation</label>
                <input type="text" name="yourRole" value={form.yourRole} onChange={handleChange} placeholder="e.g., Friend, Manager, Therapist, Partner" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-cyan-500/60" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(180, 70%, 45%)" }}>How Challenging Is This Listening Situation?</label>
                <select name="difficultyLevel" value={form.difficultyLevel} onChange={handleChange} className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500/60">
                  <option value="">Select</option>
                  <option value="easy">Easy — natural and comfortable</option>
                  <option value="moderate">Moderate — some tension</option>
                  <option value="difficult">Difficult — emotional or complex</option>
                  <option value="very-difficult">Very Difficult — high stakes or intense emotions</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(180, 70%, 45%)" }}>What Do You Want to Achieve?</label>
                <textarea name="goal" value={form.goal} onChange={handleChange} rows={2} placeholder="e.g., Help them feel heard, solve a problem, de-escalate" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-cyan-500/60 resize-none" />
              </div>
              <button type="submit" disabled={loading} className="w-full py-3 px-6 rounded-lg font-semibold text-white transition-all disabled:opacity-50 text-sm" style={{ backgroundColor: loading ? "hsl(180, 70%, 35%)" : "hsl(180, 70%, 45%)" }}>
                {loading ? "Generating Techniques..." : "Generate Listening Techniques"}
              </button>
            </form>
          </div>
          <div>
            {error && <div className="mb-6 p-4 bg-red-900/20 border border-red-500/40 rounded-xl text-red-300 text-sm">{error}</div>}
            {output ? (
              <div className="p-6 rounded-2xl border" style={{ backgroundColor: "rgba(15,15,15,0.8)", borderColor: "rgba(255,255,255,0.08)" }}>
                <h2 className="text-lg font-semibold mb-4" style={{ color: "hsl(180, 70%, 45%)" }}>Your Active Listening Package</h2>
                <div className="prose prose-invert prose-sm max-w-none text-gray-200"><ReactMarkdown>{output}</ReactMarkdown></div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center rounded-2xl border border-dashed border-white/10 p-12" style={{ backgroundColor: "rgba(15,15,15,0.4)" }}>
                <div className="text-center text-gray-500"><div className="text-4xl mb-4">👂</div><p className="text-sm">Your listening techniques will appear here</p></div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
