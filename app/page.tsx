"use client";
import { useState } from "react";

const categories = [
  { name: "Coding", icon: "💻", count: 120 },
  { name: "Writing", icon: "✍️", count: 85 },
  { name: "Marketing", icon: "📈", count: 75 },
  { name: "Design", icon: "🎨", count: 60 },
  { name: "Business", icon: "💼", count: 90 },
  { name: "Data", icon: "📊", count: 70 },
];

const samplePrompts = [
  { category: "Coding", title: "Debug Any Error", preview: "You are a senior debugging expert. Given the following error message and code context, provide: 1) Root cause analysis 2) The exact fix with code 3) Why this happened and how to prevent it...", blur: true },
  { category: "Marketing", title: "Landing Page Copy", preview: "Write conversion-focused copy for a landing page. Product: [X]. Target audience: [Y]. Key benefit: [Z]. Use the PAS framework (Problem, Agitate, Solution). Include: headline, subhead, 3 bullet...", blur: true },
  { category: "Business", title: "Competitive Analysis", preview: "Analyze [company] as a competitor. Research their: pricing model, target market, key features, weaknesses, recent moves. Then identify 3 specific opportunities where we can...", blur: true },
  { category: "Coding", title: "Code Review Pro", preview: "Review this code for: bugs, security issues, performance, readability, and best practices. For each issue found, explain the problem, show the fix, and rate severity (critical/warning/info)...", blur: false },
];

const faqs = [
  { q: "What format are the prompts in?", a: "Markdown files organized by category. Copy-paste ready with placeholder variables clearly marked." },
  { q: "Do they work with ChatGPT/Claude/Gemini?", a: "Yes. All prompts are model-agnostic and tested across major LLMs." },
  { q: "How often do you add new prompts?", a: "Weekly updates. New prompts are added based on community requests and emerging use cases." },
  { q: "Can I get a refund?", a: "14-day money-back guarantee, no questions asked." },
];

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      await fetch("/api/waitlist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, product: "promptvault" }) });
      setSubmitted(true);
    } catch { alert("Something went wrong."); }
    setLoading(false);
  };

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 via-transparent to-teal-900/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-3xl" />
        <div className="relative max-w-5xl mx-auto px-6 pt-32 pb-24 text-center">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-sm font-medium">
            📦 500+ prompts and growing weekly
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
            Stop Writing Bad Prompts.{" "}<span className="gradient-text-green">Start Shipping.</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
            500+ battle-tested AI prompts for developers and creators. Copy, paste, customize, ship. Every prompt tested across ChatGPT, Claude, and Gemini.
          </p>
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="flex-1 px-5 py-3.5 rounded-xl bg-gray-900 border border-gray-700 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 text-white placeholder-gray-500" />
              <button type="submit" disabled={loading} className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 font-semibold transition-all disabled:opacity-50 whitespace-nowrap">
                {loading ? "Joining..." : "Get Access — $19"}
              </button>
            </form>
          ) : (
            <div className="px-6 py-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 max-w-md mx-auto">✅ You&apos;re on the list!</div>
          )}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-5xl mx-auto px-6 py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Prompts for Every Use Case</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map((c) => (
            <div key={c.name} className="p-6 rounded-2xl bg-gray-900/50 border border-emerald-500/20 hover:border-emerald-500/40 transition-colors text-center">
              <div className="text-3xl mb-3">{c.icon}</div>
              <h3 className="font-semibold text-lg">{c.name}</h3>
              <p className="text-sm text-gray-500">{c.count}+ prompts</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sample Prompts */}
      <section className="border-y border-gray-800">
        <div className="max-w-5xl mx-auto px-6 py-24">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Preview the Library</h2>
          <p className="text-gray-400 text-center mb-16">Real prompts from the vault. The full versions are even better.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {samplePrompts.map((p, i) => (
              <div key={i} className="p-6 rounded-2xl bg-gray-900/50 border border-gray-800">
                <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded">{p.category}</span>
                <h3 className="text-lg font-semibold mt-3 mb-2">{p.title}</h3>
                <p className={`text-sm text-gray-400 ${p.blur ? "line-clamp-3 select-none" : ""}`} style={p.blur ? { filter: "blur(3px)" } : {}}>
                  {p.preview}
                </p>
                {p.blur && <p className="text-xs text-emerald-400 mt-2">🔒 Full prompt available in PromptVault</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">One Price. All Prompts.</h2>
        <div className="max-w-sm mx-auto p-8 rounded-2xl bg-gradient-to-b from-gray-900 to-gray-900/50 border border-emerald-500/30 mt-12">
          <div className="text-5xl font-bold mb-2">$19</div>
          <p className="text-gray-400 mb-8">one-time</p>
          <ul className="text-left space-y-3 mb-8">
            {["500+ tested prompts", "6 categories", "Weekly new additions", "Copy-paste ready", "Model-agnostic", "Lifetime access"].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-300"><span className="text-emerald-400">✓</span>{item}</li>
            ))}
          </ul>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 font-semibold transition-all">Join Waitlist</button>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-gray-800">
        <div className="max-w-3xl mx-auto px-6 py-24">
          <h2 className="text-3xl font-bold text-center mb-16">FAQ</h2>
          <div className="space-y-6">
            {faqs.map((f, i) => (
              <div key={i} className="p-6 rounded-2xl bg-gray-900/50 border border-gray-800">
                <h3 className="text-lg font-semibold mb-2">{f.q}</h3>
                <p className="text-gray-400">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-800 py-12">
        <div className="max-w-5xl mx-auto px-6 text-center text-gray-500 text-sm">© 2026 PromptVault</div>
      </footer>
    </main>
  );
}
