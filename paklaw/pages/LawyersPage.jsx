import { useState, useEffect } from "react";
import api from "../services/api";

const CITIES = ["All Cities", "Lahore", "Karachi", "Islamabad", "Multan", "Peshawar"];
const TYPES  = [
  { val: "All Types", label: "All Types" },
  { val: "fir",       label: "FIR / Criminal" },
  { val: "agreement", label: "Agreements" },
  { val: "notice",    label: "Legal Notices" },
];
const BADGE_COLORS = {
  "Top Rated":      "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400",
  "Verified":       "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400",
  "Senior Counsel": "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400",
};

function Stars({ n }) {
  return (
    <span className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <span key={i} className={`text-xs ${i <= Math.round(n) ? "text-yellow-400" : "text-gray-300 dark:text-gray-600"}`}>★</span>
      ))}
    </span>
  );
}

export default function LawyersPage() {
  const [lawyers, setLawyers]     = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState("");
  const [city, setCity]           = useState("All Cities");
  const [type, setType]           = useState("All Types");
  const [search, setSearch]       = useState("");
  const [contacted, setContacted] = useState(new Set());

  useEffect(() => {
    fetchLawyers();
  }, [city, type]);

  const fetchLawyers = async () => {
    setLoading(true);
    setError("");
    try {
      const params = {};
      if (city !== "All Cities") params.city = city;
      if (type !== "All Types")  params.type = type;
      const res = await api.get("/lawyers", { params });
      setLawyers(res.data.lawyers);
    } catch (err) {
      setError("Could not load lawyers. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const filtered = lawyers.filter(l =>
    search === "" ||
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    l.specialization?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-sm font-bold rounded-full mb-4 border border-green-200 dark:border-green-800">
            Lawyer Recommendations
          </span>
          <h1 className="text-4xl font-black mb-3">Find a Verified Lawyer</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm max-w-lg mx-auto">
            Connect with experienced Pakistani lawyers based on case type and location.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          <input type="text" placeholder="Search by name or specialization..." value={search} onChange={e => setSearch(e.target.value)}
            className="flex-1 min-w-[200px] px-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/40 placeholder-gray-400" />
          <select value={city} onChange={e => setCity(e.target.value)}
            className="px-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/40">
            {CITIES.map(c => <option key={c}>{c}</option>)}
          </select>
          <select value={type} onChange={e => setType(e.target.value)}
            className="px-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/40">
            {TYPES.map(t => <option key={t.val} value={t.val}>{t.label}</option>)}
          </select>
        </div>

        {/* States */}
        {loading && (
          <div className="text-center py-20">
            <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-500 font-semibold">Loading lawyers...</p>
          </div>
        )}

        {error && !loading && (
          <div className="text-center py-16 text-red-500">
            <p className="text-4xl mb-4">⚠️</p>
            <p className="font-bold">{error}</p>
            <button onClick={fetchLawyers} className="mt-4 px-6 py-2 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-colors text-sm">
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-5 font-semibold">
              {filtered.length} lawyer{filtered.length !== 1 ? "s" : ""} found
            </p>
            {filtered.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <p className="text-4xl mb-4">🔍</p>
                <p className="font-bold">No lawyers found</p>
                <p className="text-sm mt-1">Try changing the city or case type</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map((l, i) => (
                  <div key={l._id || i} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5 hover:border-green-300 dark:hover:border-green-700 hover:shadow-lg hover:shadow-green-500/10 transition-all duration-300 flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center text-white font-black text-lg shadow-md">
                          {l.name?.split(" ")[1]?.[0] || "L"}
                        </div>
                        <div>
                          <p className="font-black text-sm">{l.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{l.specialization}</p>
                        </div>
                      </div>
                      {l.badge && (
                        <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${BADGE_COLORS[l.badge] || BADGE_COLORS["Verified"]}`}>
                          {l.badge}
                        </span>
                      )}
                    </div>
                    <div className="space-y-2 mb-4 flex-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">📍 Location</span>
                        <span className="font-semibold">{l.city}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">💼 Experience</span>
                        <span className="font-semibold">{l.experience} years</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">⭐ Rating</span>
                        <div className="flex items-center gap-1.5">
                          <Stars n={l.rating} />
                          <span className="font-semibold text-xs">{l.rating} ({l.reviewCount})</span>
                        </div>
                      </div>
                      {l.languages?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          {l.languages.map(ln => (
                            <span key={ln} className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-lg text-xs font-medium">{ln}</span>
                          ))}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => setContacted(prev => new Set([...prev, l._id || i]))}
                      className={`w-full py-2.5 font-bold rounded-xl text-sm transition-all ${
                        contacted.has(l._id || i)
                          ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 cursor-default"
                          : "bg-green-600 hover:bg-green-700 text-white shadow-sm"
                      }`}
                    >
                      {contacted.has(l._id || i) ? "✓ Contact Info Revealed" : "📞 Contact Lawyer"}
                    </button>
                    {contacted.has(l._id || i) && (
                      <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-2 font-medium">{l.phone}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        <div className="mt-8 p-4 bg-yellow-50 dark:bg-yellow-900/10 rounded-xl border border-yellow-200 dark:border-yellow-800/30 text-center">
          <p className="text-xs text-yellow-700 dark:text-yellow-400 font-medium">
            ⚠️ Always verify lawyer credentials before hiring. PakLaw does not guarantee availability or services.
          </p>
        </div>
      </div>
    </div>
  );
}