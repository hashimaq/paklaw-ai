import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-950 dark:bg-black text-gray-400 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">

          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-500 to-emerald-700 flex items-center justify-center">
                <span className="text-white font-bold text-base">⚖</span>
              </div>
              <div>
                <span className="font-black text-white text-lg leading-none">PakLaw</span>
                <span className="block text-[10px] text-green-400 font-semibold tracking-widest uppercase leading-none">AI Assistant</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-sm mb-4">
              Pakistan's AI-powered legal document assistant. Helping citizens understand FIRs, legal notices, and agreements in simple Urdu/English.
            </p>
            <p className="text-xs text-yellow-500/80 bg-yellow-500/10 border border-yellow-500/20 rounded-lg px-3 py-2">
              ⚠️ PakLaw is for information only — not a substitute for professional legal advice.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Upload Document", to: "/upload" },
                { label: "AI Chatbot", to: "/chatbot" },
                { label: "Legal Guidance", to: "/guidance" },
                { label: "Find Lawyers", to: "/lawyers" },
                { label: "Case History", to: "/history" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-green-400 transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Doc Types + Credit */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm">Document Types</h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500 shrink-0"></span>FIR</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>Legal Notices</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-teal-500 shrink-0"></span>Agreements</li>
            </ul>
            <div className="mt-6">
              <h4 className="text-white font-bold mb-2 text-sm">UCP FYP Project</h4>
              <p className="text-xs leading-relaxed">Hashim · Luqman · Huzaifa<br />Advisor: Dr. Gulshan Saleem<br />University of Central Punjab</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs">© 2025 PakLaw AI Assistant — University of Central Punjab</p>
          <p className="text-xs text-green-500">Built with ❤️ for Pakistani Citizens</p>
        </div>
      </div>
    </footer>
  );
}