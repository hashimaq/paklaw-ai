import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const DOC_TYPES = ["Auto-Detect", "FIR (First Information Report)", "Legal Notice", "Agreement / Contract"];

export default function UploadPage() {
  const { user } = useAuth();
  const navigate  = useNavigate();

  const [dragging, setDragging] = useState(false);
  const [file, setFile]         = useState(null);
  const [lang, setLang]         = useState("english");
  const [docType, setDocType]   = useState("Auto-Detect");
  const [stage, setStage]       = useState("idle");
  const [error, setError]       = useState("");
  const [result, setResult]     = useState(null);
  const [feedback, setFeedback] = useState(null);
  const fileRef = useRef();

  const handleFile = (f) => {
    if (!f) return;
    if (!["image/jpeg","image/png","application/pdf"].includes(f.type)) {
      setError("Only JPG, PNG or PDF files are supported.");
      return;
    }
    setFile(f);
    setStage("idle");
    setResult(null);
    setError("");
  };

  const analyze = async () => {
    if (!file) return;
    if (!user) { navigate("/login"); return; }

    setError("");
    setStage("uploading");

    try {
      // Step 1 — upload file
      const formData = new FormData();
      formData.append("document", file);
      formData.append("language", lang);

      const uploadRes = await api.post("/documents/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const docId = uploadRes.data.document._id;
      setStage("ocr");

      // Step 2 — trigger AI analysis
      const analyzeRes = await api.post(`/ai/analyze/${docId}`);
      setStage("classify");

      // Small delay so user sees classify stage
      await new Promise(r => setTimeout(r, 600));

      setResult(analyzeRes.data.document);
      setStage("done");

    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
      setStage("idle");
    }
  };

  const submitFeedback = async (helpful) => {
    try {
      await api.post("/feedback", { documentId: result?._id, helpful });
      setFeedback(helpful ? "yes" : "no");
    } catch {
      setFeedback(helpful ? "yes" : "no"); // still mark locally
    }
  };

  const STAGES = {
    idle:      { label: "",                               pct: 0   },
    uploading: { label: "Uploading document...",          pct: 25  },
    ocr:       { label: "Running OCR text extraction...", pct: 60  },
    classify:  { label: "Classifying document type...",   pct: 85  },
    done:      { label: "Analysis complete!",             pct: 100 },
  };

  const busy = ["uploading","ocr","classify"].includes(stage);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white pt-20 pb-16">
      <div className="max-w-5xl mx-auto px-6">

        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-sm font-bold rounded-full mb-4 border border-green-200 dark:border-green-800">
            OCR + AI Analysis
          </span>
          <h1 className="text-4xl font-black mb-3">Upload Your Legal Document</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm max-w-lg mx-auto">
            Upload a scanned FIR, legal notice, or agreement. We'll read, classify, and explain it in simple language.
          </p>
          {!user && (
            <p className="mt-3 text-sm text-yellow-600 dark:text-yellow-400 font-semibold">
              ⚠️ You need to{" "}
              <Link to="/login" className="underline">login</Link> or{" "}
              <Link to="/register" className="underline">register</Link> to analyze documents.
            </p>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-5">

            {/* Drop Zone */}
            <div
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); }}
              onClick={() => fileRef.current.click()}
              className={`cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-300 p-10 text-center select-none ${
                dragging ? "border-green-500 bg-green-50 dark:bg-green-900/20 scale-[1.01]"
                : file    ? "border-green-400 bg-green-50/50 dark:bg-green-900/10"
                          : "border-gray-300 dark:border-gray-700 hover:border-green-400 dark:hover:border-green-600 bg-gray-50 dark:bg-gray-900"
              }`}
            >
              <input ref={fileRef} type="file" className="hidden" accept=".jpg,.jpeg,.png,.pdf"
                onChange={(e) => handleFile(e.target.files[0])} />
              {file ? (
                <div>
                  <div className="text-5xl mb-3">{file.type === "application/pdf" ? "📋" : "🖼️"}</div>
                  <p className="font-bold text-green-700 dark:text-green-400 text-lg">{file.name}</p>
                  <p className="text-sm text-gray-500 mt-1">{(file.size / 1024).toFixed(1)} KB · Click to change</p>
                </div>
              ) : (
                <div>
                  <div className="w-16 h-16 bg-green-100 dark:bg-green-900/40 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">📤</div>
                  <p className="text-lg font-bold mb-1">Drag & drop your document</p>
                  <p className="text-sm text-gray-500 mb-4">or click to browse</p>
                  <div className="flex justify-center gap-2 text-xs">
                    {["JPG","PNG","PDF"].map(t => (
                      <span key={t} className="px-3 py-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full font-semibold">{t}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {error && (
              <div className="px-4 py-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-sm font-medium">
                ⚠️ {error}
              </div>
            )}

            {/* Options */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold mb-2 text-gray-700 dark:text-gray-300">Output Language</label>
                <div className="flex rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                  {[["english","English"],["urdu","اردو"],["both","Both"]].map(([val,lbl]) => (
                    <button key={val} onClick={() => setLang(val)}
                      className={`flex-1 py-2.5 text-sm font-bold transition-colors ${
                        lang === val ? "bg-green-600 text-white" : "bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                      }`}>
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold mb-2 text-gray-700 dark:text-gray-300">Document Type</label>
                <select value={docType} onChange={e => setDocType(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/40">
                  {DOC_TYPES.map(d => <option key={d}>{d}</option>)}
                </select>
              </div>
            </div>

            {/* Analyze Button */}
            <button onClick={analyze} disabled={!file || busy || !user}
              className="w-full py-4 bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black rounded-xl transition-all shadow-lg shadow-green-600/30 text-base flex items-center justify-center gap-2">
              {busy
                ? <><span className="animate-spin inline-block">⚙️</span> Processing...</>
                : stage === "done"
                ? <><span>✅</span> Done — Upload Another?</>
                : <><span>🔍</span> Analyze Document</>}
            </button>

            {/* Progress */}
            {stage !== "idle" && (
              <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-5 border border-gray-200 dark:border-gray-800">
                <div className="flex justify-between text-sm font-bold mb-3">
                  <span className="text-gray-700 dark:text-gray-300">{STAGES[stage].label}</span>
                  <span className="text-green-600">{STAGES[stage].pct}%</span>
                </div>
                <div className="h-2.5 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full transition-all duration-700"
                    style={{ width: `${STAGES[stage].pct}%` }} />
                </div>
                <div className="flex gap-5 mt-4">
                  {[["Upload",25],["OCR",60],["Classify",85],["Done",100]].map(([lbl,p]) => (
                    <div key={lbl} className={`flex items-center gap-1 text-xs font-semibold ${STAGES[stage].pct >= p ? "text-green-600" : "text-gray-400"}`}>
                      {STAGES[stage].pct >= p ? "✓" : "○"} {lbl}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="bg-green-50 dark:bg-green-900/20 rounded-2xl p-5 border border-green-100 dark:border-green-900">
              <h3 className="font-bold text-green-800 dark:text-green-300 mb-3 text-sm">✓ Supported Formats</h3>
              <ul className="space-y-2 text-sm text-green-700 dark:text-green-400">
                <li>📸 JPG / JPEG</li>
                <li>🖼️ PNG Images</li>
                <li>📋 PDF Documents</li>
              </ul>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/10 rounded-2xl p-5 border border-blue-100 dark:border-blue-900/20">
              <h3 className="font-bold text-blue-800 dark:text-blue-300 mb-2 text-sm">🔒 Privacy First</h3>
              <p className="text-sm text-blue-700 dark:text-blue-400 leading-relaxed">Your documents are processed securely and never shared.</p>
            </div>
            <div className="bg-yellow-50 dark:bg-yellow-900/10 rounded-2xl p-5 border border-yellow-100 dark:border-yellow-800/20">
              <h3 className="font-bold text-yellow-800 dark:text-yellow-400 mb-2 text-sm">⚠️ Disclaimer</h3>
              <p className="text-xs text-yellow-700 dark:text-yellow-500 leading-relaxed">Information only — not legal advice. Consult a qualified lawyer.</p>
            </div>
            <Link to="/lawyers" className="block bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 hover:border-green-300 dark:hover:border-green-700 transition-colors group">
              <p className="font-bold text-sm mb-1 group-hover:text-green-600 transition-colors">👨‍⚖️ Need a Lawyer?</p>
              <p className="text-xs text-gray-500">Find verified lawyers near you →</p>
            </Link>
          </div>
        </div>

        {/* Results from real API */}
        {stage === "done" && result && (
          <div className="mt-10 bg-white dark:bg-gray-900 rounded-2xl border border-green-200 dark:border-green-800 shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-4 flex items-center justify-between">
              <h2 className="text-white font-black text-lg">📊 Analysis Results</h2>
              <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">
                {result.confidence ? `${result.confidence}% confident` : "Complete"}
              </span>
            </div>
            <div className="p-6 space-y-6">

              <div className="flex flex-wrap items-center gap-3">
                <span className="px-4 py-1.5 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 font-black rounded-full text-sm">
                  🚨 {result.docType}
                </span>
              </div>

              {/* Extracted Fields */}
              {result.extractedFields && Object.keys(result.extractedFields).length > 0 && (
                <div>
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Extracted Information</p>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {Object.entries(result.extractedFields).map(([k, v]) => (
                      <div key={k} className="flex justify-between px-4 py-2.5 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm">
                        <span className="text-gray-500 capitalize">{k}</span>
                        <span className="font-semibold">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Summaries */}
              <div className="grid sm:grid-cols-2 gap-4">
                {(lang === "english" || lang === "both") && result.summaryEn && (
                  <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 border border-green-100 dark:border-green-800">
                    <p className="text-xs font-black text-green-700 dark:text-green-400 mb-2 uppercase tracking-wide">English Summary</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{result.summaryEn}</p>
                  </div>
                )}
                {(lang === "urdu" || lang === "both") && result.summaryUr && (
                  <div className="bg-blue-50 dark:bg-blue-900/10 rounded-xl p-4 border border-blue-100 dark:border-blue-900/20" dir="rtl">
                    <p className="text-xs font-black text-blue-700 dark:text-blue-400 mb-2">اردو خلاصہ</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300 leading-loose">{result.summaryUr}</p>
                  </div>
                )}
              </div>

              {/* Extracted Raw Text */}
              {result.extractedText && (
                <details className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
                  <summary className="text-xs font-black text-gray-500 uppercase tracking-widest cursor-pointer">
                    Raw Extracted Text (OCR)
                  </summary>
                  <p className="mt-3 text-xs text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-wrap font-mono">
                    {result.extractedText}
                  </p>
                </details>
              )}

              {/* Actions */}
              <div className="flex flex-wrap gap-3">
                <Link to="/chatbot" className="px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl transition-colors text-sm flex items-center gap-2">
                  💬 Ask Questions
                </Link>
                <Link to="/guidance" className="px-6 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-white font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-sm">
                  🗺️ Get Guidance
                </Link>
                <Link to="/lawyers" className="px-6 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-white font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-sm">
                  👨‍⚖️ Find Lawyer
                </Link>
              </div>

              {/* Feedback — hits real API */}
              <div className="flex items-center gap-4 pt-2 border-t border-gray-100 dark:border-gray-800">
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">Was this helpful?</p>
                {feedback ? (
                  <span className="text-green-600 dark:text-green-400 font-bold text-sm">✓ Thanks for your feedback!</span>
                ) : (
                  <>
                    <button onClick={() => submitFeedback(true)}  className="px-5 py-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 font-bold rounded-lg hover:bg-green-200 transition-colors text-sm">👍 Helpful</button>
                    <button onClick={() => submitFeedback(false)} className="px-5 py-2 bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 font-bold rounded-lg hover:bg-red-200 transition-colors text-sm">👎 Not Helpful</button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}