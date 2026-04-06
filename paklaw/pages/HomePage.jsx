import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const features = [
  { icon: "📄", title: "OCR Document Reading", desc: "Upload scanned FIRs, notices or agreements. Text extracted automatically using Tesseract & Google Vision.", link: "/upload" },
  { icon: "🧠", title: "AI Classification", desc: "NLP identifies document type and pulls key details — dates, parties, case numbers.", link: "/upload" },
  { icon: "💬", title: "Legal AI Chatbot", desc: "Ask questions about your document. Rule-based chatbot gives controlled, reliable answers.", link: "/chatbot" },
  { icon: "🗺️", title: "Step-by-Step Guidance", desc: "Structured guidance tailored to your document type — in simple Urdu or English.", link: "/guidance" },
  { icon: "👨‍⚖️", title: "Lawyer Recommendations", desc: "Find verified lawyers by case type, city, and ratings.", link: "/lawyers" },
  { icon: "📚", title: "Case History", desc: "View anonymized similar cases for reference and precedent awareness.", link: "/history" },
];

const steps = [
  { n: "01", icon: "⬆️", title: "Upload Document", desc: "Scan or photo your legal paper. Upload as JPG, PNG, or PDF." },
  { n: "02", icon: "🔍", title: "OCR & Classify", desc: "System reads text and identifies what type of document it is." },
  { n: "03", icon: "📖", title: "Simple Explanation", desc: "Plain Urdu/English summary of your document's key points." },
  { n: "04", icon: "✅", title: "Take Action", desc: "Follow guidance, chat with AI, or connect with a lawyer." },
];

const docTypes = [
  { icon: "🚨", short: "FIR", full: "First Information Report", desc: "Understand FIR charges, sections, and your rights", color: "red" },
  { icon: "📜", short: "Notice", full: "Legal Notice", desc: "Decode legal notices, deadlines, and obligations", color: "blue" },
  { icon: "🤝", short: "Agreement", full: "Contract / Agreement", desc: "Simplify contracts — know what you're signing", color: "green" },
];

const colorMap = {
  red:   { bg: "from-red-500/10 to-transparent",   border: "border-red-200/60 dark:border-red-900/40",   badge: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300" },
  blue:  { bg: "from-blue-500/10 to-transparent",  border: "border-blue-200/60 dark:border-blue-900/40", badge: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300" },
  green: { bg: "from-green-500/10 to-transparent", border: "border-green-200/60 dark:border-green-900/40",badge: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300" },
};

export default function HomePage() {
  const [counts, setCounts] = useState([0, 0, 0, 0]);
  const targets = [3, 80, 100, 24];
  const suffixes = ["", "%", "+", "/7"];
  const labels = ["Document Types", "Classification Accuracy", "Target Beta Users", "Hour Availability"];

  useEffect(() => {
    const timer = setInterval(() => {
      setCounts(prev =>
        prev.map((v, i) => v < targets[i] ? Math.min(v + Math.ceil(targets[i] / 35), targets[i]) : v)
      );
    }, 40);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white dark:bg-gray-950 text-gray-900 dark:text-white">

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
        {/* bg blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-10 -left-20 w-[500px] h-[500px] bg-green-400/10 dark:bg-green-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-emerald-400/10 dark:bg-emerald-500/5 rounded-full blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04]"
            style={{
              backgroundImage: "linear-gradient(rgba(34,197,94,1) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,1) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center w-full">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-green-100 dark:bg-green-900/30 rounded-full text-green-700 dark:text-green-400 text-sm font-semibold mb-6 border border-green-200 dark:border-green-800">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Pakistan's First AI Legal Assistant
            </div>
            <h1 className="text-5xl lg:text-6xl font-black leading-[1.1] mb-6">
              Understand Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-500 mt-1">
                Legal Documents
              </span>
              Easily
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-8 max-w-lg">
              Confused by FIRs, legal notices, or agreements? PakLaw reads your scanned documents, explains them in simple Urdu or English, and tells you exactly what to do next.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <Link to="/upload" className="px-8 py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-lg shadow-green-600/30 hover:shadow-green-600/50 transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2 text-base">
                📄 Upload Document
              </Link>
              <Link to="/chatbot" className="px-8 py-3.5 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-800 dark:text-white font-bold rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2 text-base shadow-sm">
                💬 Try AI Chatbot
              </Link>
            </div>
            <div className="flex flex-wrap gap-5 text-sm text-gray-500 dark:text-gray-400">
              {["100% Free", "Secure & Private", "Urdu & English", "No Legal Jargon"].map(t => (
                <span key={t} className="flex items-center gap-1.5">
                  <span className="text-green-500 font-bold">✓</span> {t}
                </span>
              ))}
            </div>
          </div>

          {/* Right — Preview Card */}
          <div className="hidden lg:flex justify-center">
            <div className="relative w-full max-w-sm">
              <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/40 rounded-xl flex items-center justify-center text-lg">📄</div>
                    <div>
                      <p className="font-bold text-sm">FIR_2024_001.pdf</p>
                      <p className="text-xs text-gray-400">Analyzing...</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-xs font-bold rounded-full">FIR</span>
                </div>
                <div className="h-px bg-gray-100 dark:bg-gray-800" />
                <div className="space-y-2">
                  <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Extracted Info</p>
                  {[["Case No.", "FIR-2024/147"], ["Station", "Model Town, LHR"], ["Section", "PPC 420, 506"], ["Filed On", "15 Jan 2024"]].map(([k, v]) => (
                    <div key={k} className="flex justify-between text-sm">
                      <span className="text-gray-500">{k}</span>
                      <span className="font-semibold">{v}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-3 border border-green-100 dark:border-green-800">
                  <p className="text-[11px] font-bold text-green-700 dark:text-green-400 mb-1">🤖 AI Summary (Urdu)</p>
                  <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">یہ FIR آپ کے خلاف دھوکہ دہی کے الزام میں درج ہے۔ فوری طور پر وکیل سے رجوع کریں۔</p>
                </div>
                <div className="flex gap-2">
                  <div className="flex-1 h-1.5 bg-green-500 rounded-full" />
                  <div className="w-8 h-1.5 bg-green-200 dark:bg-green-900 rounded-full" />
                </div>
                <p className="text-center text-xs text-green-600 dark:text-green-400 font-semibold">94% confidence · FIR identified</p>
              </div>
              <div className="absolute -top-4 -right-4 bg-green-600 text-white rounded-2xl px-4 py-2 shadow-xl text-sm font-bold animate-bounce">
                80% Accuracy ✓
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl px-4 py-2 shadow-lg text-sm font-bold">
                🔒 Secure Upload
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="py-12 bg-green-600">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-white text-center">
          {targets.map((_, i) => (
            <div key={i}>
              <div className="text-4xl font-black mb-1">{counts[i]}{suffixes[i]}</div>
              <div className="text-green-100 text-sm font-medium">{labels[i]}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── DOC TYPES ── */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-green-600 dark:text-green-400 font-bold text-xs uppercase tracking-widest">Supported Documents</span>
            <h2 className="text-4xl font-black mt-2 mb-3">We Handle These 3 Types</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto text-sm">Focused on the most common legal documents Pakistani citizens encounter</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {docTypes.map((d) => {
              const c = colorMap[d.color];
              return (
                <Link key={d.short} to="/upload" className={`group p-8 rounded-2xl border bg-gradient-to-br ${c.bg} ${c.border} hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}>
                  <div className="text-5xl mb-5">{d.icon}</div>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 ${c.badge}`}>{d.short}</span>
                  <h3 className="text-xl font-black mb-2 text-gray-900 dark:text-white">{d.full}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">{d.desc}</p>
                  <div className="text-green-600 dark:text-green-400 font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                    Upload & Analyze <span>→</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-green-600 dark:text-green-400 font-bold text-xs uppercase tracking-widest">All Features</span>
            <h2 className="text-4xl font-black mt-2 mb-3">Everything You Need</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => (
              <Link key={f.title} to={f.link} className="group p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-green-300 dark:hover:border-green-700 hover:shadow-lg hover:shadow-green-500/10 transition-all duration-300 hover:-translate-y-0.5">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/40 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <h3 className="text-base font-bold mb-2 text-gray-900 dark:text-white">{f.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-green-600 dark:text-green-400 font-bold text-xs uppercase tracking-widest">Process</span>
            <h2 className="text-4xl font-black mt-2 mb-3">How It Works</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s) => (
              <div key={s.n} className="text-center">
                <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 shadow-lg shadow-green-600/30">
                  {s.icon}
                </div>
                <div className="text-xs font-black text-green-500 mb-1 tracking-widest">{s.n}</div>
                <h3 className="text-sm font-bold mb-2 text-gray-900 dark:text-white">{s.title}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DISCLAIMER ── */}
      <section className="py-6 bg-yellow-50 dark:bg-yellow-900/10 border-y border-yellow-200 dark:border-yellow-800/20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-yellow-800 dark:text-yellow-400 text-sm font-medium">
            ⚖️ <strong>Legal Disclaimer:</strong> PakLaw AI Assistant is for informational purposes only. It does not provide legal advice, predict outcomes, or replace a licensed attorney. Always consult a qualified lawyer.
          </p>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-gradient-to-br from-green-600 to-emerald-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-60 h-60 bg-white rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-black mb-4">Ready to Understand Your Document?</h2>
          <p className="text-green-100 text-lg mb-10">Upload now — no account needed to get started.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/upload" className="px-10 py-4 bg-white text-green-700 font-black rounded-xl hover:bg-gray-50 transition-colors shadow-xl text-base">
              📄 Upload Document
            </Link>
            <Link to="/register" className="px-10 py-4 border border-white/40 text-white font-bold rounded-xl hover:bg-white/10 transition-colors text-base">
              Create Free Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}