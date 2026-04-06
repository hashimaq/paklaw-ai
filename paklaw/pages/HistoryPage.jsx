import { useState, useEffect } from "react";
import api from "../services/api";

const TYPES    = ["All", "FIR", "Legal Notice", "Agreement"];
const OUTCOMES = ["All Outcomes", "Acquitted", "Settled", "Resolved in Court", "Bail Granted", "Arbitration", "Ongoing"];

const TYPE_ICONS    = { FIR: "🚨", "Legal Notice": "📜", Agreement: "🤝" };
const OUTCOME_COLORS = {
  "Acquitted":         "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400",
  "Settled":           "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400",
  "Resolved in Court": "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400",
  "Bail Granted":      "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400",
  "Arbitration":       "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400",
  "Ongoing":           "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300",
};

export default function HistoryPage() {
  const [cases, setCases]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState("");
  const [type, setType]       = useState("All");
  const [outcome, setOutcome] = useState("All Outcomes");
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    fetchCases();
  }, [type, outcome]);

  const fetchCases = async () => {
    setLoading(true);
    setError("");
    try {
      const params = {};
      if (type    !== "All")          params.type    = type;
      if (outcome !== "All Outcomes") params.outcome = outcome;
      const res = await api.get("/cases", { params });
      setCases(res.data.cases);
    } catch {
      setError("Could not load cases. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white pt-20 pb-16">
      <div className="max-w-5xl mx-auto px-6">

        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-sm font-bold rounded-full mb-4 border border-green-200 dark:border-green-800">
            Anonymized Case Records
          </span>
          <h1 className="text-4xl font-black mb-3">Case History Reference</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm max-w-lg mx-auto">
            Browse anonymized similar cases. All personal information is removed.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          <div className="flex rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
            {TYPES.map(t => (
              <button key={t} onClick={() => setType(t)}
                className={`px-4 py-2 text-sm font-bold transition-colors ${
                  type === t ? "bg-green-600 text-white" : "bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                }`}>
                {t === "All" ? "All Types" : t}
              </button>
            ))}
          </div>
          <select value={outcome} onChange={e => setOutcome(e.target.value)}
            className="px-4 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/40">
            {OUTCOMES.map(o => <option key={o}>{o}</option>)}
          </select>
        </div>

        {/* States */}
        {loading && (
          <div className="text-center py-20">
            <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-500 font-semibold">Loading cases...</p>
          </div>
        )}

        {error && !loading && (
          <div className="text-center py-16">
            <p className="text-4xl mb-4">⚠️</p>
            <p className="text-red-500 font-bold">{error}</p>
            <button onClick={fetchCases} className="mt-4 px-6 py-2 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-colors text-sm">Retry</button>
          </div>
        )}

        {!loading && !error && (
          <>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-5 font-semibold">
              {cases.length} case{cases.length !== 1 ? "s" : ""} found
            </p>
            {cases.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <p className="text-4xl mb-4">📂</p>
                <p className="font-bold">No cases found for selected filters</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cases.map((c) => (
                  <div key={c._id} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden hover:border-green-200 dark:hover:border-green-800 transition-all">
                    <div className="p-5 cursor-pointer flex items-start justify-between gap-4"
                      onClick={() => setExpanded(expanded === c._id ? null : c._id)}>
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center text-xl shrink-0">
                          {TYPE_ICONS[c.type] || "📄"}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="text-xs font-bold text-gray-400 font-mono">{c.caseId}</span>
                            <span className={`px-2.5 py-0.5 text-xs font-bold rounded-full ${OUTCOME_COLORS[c.outcome] || ""}`}>
                              {c.outcome}
                            </span>
                          </div>
                          <h3 className="font-black text-base">{c.title}</h3>
                          <div className="flex flex-wrap gap-3 mt-1 text-xs text-gray-500 dark:text-gray-400">
                            <span>📍 {c.city}</span>
                            <span>📅 {c.year}</span>
                            <span>⏱ {c.duration}</span>
                            {c.similarityScore && (
                              <span className="text-green-600 dark:text-green-400 font-semibold">
                                🎯 {c.similarityScore}% typical match
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <span className={`text-gray-400 transition-transform duration-200 shrink-0 ${expanded === c._id ? "rotate-180" : ""}`}>▼</span>
                    </div>

                    {expanded === c._id && (
                      <div className="border-t border-gray-100 dark:border-gray-800 px-5 pb-5 pt-4 space-y-4">
                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{c.summary}</p>
                        {c.sections?.length > 0 && (
                          <div>
                            <p className="text-xs font-black text-gray-400 uppercase tracking-wider mb-2">Sections / Laws Applied</p>
                            <div className="flex flex-wrap gap-2">
                              {c.sections.map(s => (
                                <span key={s} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-semibold rounded-lg">{s}</span>
                              ))}
                            </div>
                          </div>
                        )}
                        <div className="flex flex-wrap gap-2">
                          <a href="/chatbot" className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-xs font-bold rounded-lg transition-colors">💬 Ask About This</a>
                          <a href="/lawyers" className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-xs font-bold rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">👨‍⚖️ Find Lawyer</a>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/10 rounded-xl border border-blue-200 dark:border-blue-800/30 text-center">
          <p className="text-xs text-blue-700 dark:text-blue-400 font-medium">
            🔒 All cases are fully anonymized. No personal information is stored or displayed.
          </p>
        </div>
      </div>
    </div>
  );
}