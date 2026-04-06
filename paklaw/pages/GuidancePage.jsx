import { useState } from "react";
import { Link } from "react-router-dom";

const GUIDANCE = {
  fir: {
    label: "FIR (First Information Report)",
    icon: "🚨",
    color: "red",
    steps: [
      { title: "Stay Calm & Read the FIR", desc: "First, get a copy of the FIR from the relevant police station. Read it carefully to understand the sections applied, complainant's name, and the allegations made against you.", time: "Immediately" },
      { title: "Contact a Lawyer Immediately", desc: "This is the most important step. Contact a criminal lawyer as soon as possible. Do not speak to police without a lawyer present. Your lawyer will advise you on the best course of action.", time: "Within 24 hours" },
      { title: "Apply for Anticipatory Bail", desc: "If you have not yet been arrested, your lawyer can apply for anticipatory bail (pre-arrest bail) at the Sessions Court or High Court. This prevents your arrest while the matter is being heard.", time: "Before arrest" },
      { title: "Gather Evidence", desc: "Collect any documents, messages, receipts, witnesses, or other evidence that can support your case or contradict the allegations in the FIR.", time: "As soon as possible" },
      { title: "Respond Legally — Don't Flee", desc: "Do not leave the city or go into hiding. This can be interpreted as an admission of guilt. Cooperate with your lawyer and follow legal procedures.", time: "Ongoing" },
      { title: "Attend Court Hearings", desc: "Attend all scheduled court dates with your lawyer. Missing hearings can result in a warrant being issued for your arrest.", time: "As scheduled" },
      { title: "Challenge False FIR if Applicable", desc: "If the FIR is false or malicious, your lawyer can file a petition in the High Court under Section 561-A CrPC to quash the FIR.", time: "With lawyer's advice" },
    ],
  },
  notice: {
    label: "Legal Notice",
    icon: "📜",
    color: "blue",
    steps: [
      { title: "Read the Notice Carefully", desc: "Read the entire notice to understand: who sent it, what they are claiming, what they want from you, and the deadline given for response.", time: "Immediately" },
      { title: "Note the Response Deadline", desc: "Legal notices typically give 15–30 days to respond. Mark the deadline clearly. Failure to respond on time can be used against you in court.", time: "Immediately" },
      { title: "Consult a Lawyer", desc: "Consult a lawyer who specializes in the relevant area (civil, property, employment, etc.) to understand your position and draft a proper response.", time: "Within 3–5 days" },
      { title: "Draft and Send a Response", desc: "Send a formal written response through a lawyer. Acknowledge receipt of the notice, address each claim specifically, and state your position clearly.", time: "Before deadline" },
      { title: "Try to Negotiate/Settle", desc: "Many legal disputes can be resolved without going to court. Your lawyer can negotiate with the other party's lawyer to reach a mutual agreement.", time: "If applicable" },
      { title: "File a Case if Needed", desc: "If the other party does not accept your response and files a case, your lawyer will represent you in court. Make sure all evidence is ready.", time: "If litigation begins" },
    ],
  },
  agreement: {
    label: "Agreement / Contract",
    icon: "🤝",
    color: "green",
    steps: [
      { title: "Read Every Clause Carefully", desc: "Before signing, read every single clause. Pay special attention to: payment terms, duration, penalties, termination clauses, and dispute resolution methods.", time: "Before signing" },
      { title: "Understand Technical/Legal Terms", desc: "Use PakLaw to simplify any legal terms you don't understand. Do not sign an agreement you don't fully understand.", time: "Before signing" },
      { title: "Negotiate Unfair Clauses", desc: "If any clause seems unfair or one-sided, negotiate with the other party before signing. Many terms in agreements are negotiable.", time: "Before signing" },
      { title: "Get a Lawyer to Review", desc: "For important agreements (property, business, large amounts), always get a lawyer to review the document before you sign.", time: "Recommended" },
      { title: "Keep Copies of Everything", desc: "After signing, keep at least 2 copies of the signed agreement — one for you, one for the other party. Store securely.", time: "After signing" },
      { title: "Follow Agreement Terms", desc: "Ensure all parties fulfill their obligations as agreed. Keep records of payments, communications, and any changes to the agreement.", time: "Ongoing" },
      { title: "Handle Disputes Legally", desc: "If the other party violates the agreement, consult a lawyer to understand your options: negotiation, mediation, or filing a case in court.", time: "If breach occurs" },
    ],
  },
};

const colorMap = {
  red:   { badge: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400", dot: "bg-red-500", line: "bg-red-200 dark:bg-red-900" },
  blue:  { badge: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400", dot: "bg-blue-500", line: "bg-blue-200 dark:bg-blue-900" },
  green: { badge: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400", dot: "bg-green-500", line: "bg-green-200 dark:bg-green-900" },
};

export default function GuidancePage() {
  const [selected, setSelected] = useState("fir");
  const g = GUIDANCE[selected];
  const c = colorMap[g.color];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-sm font-bold rounded-full mb-4 border border-green-200 dark:border-green-800">
            Step-by-Step Legal Guidance
          </span>
          <h1 className="text-4xl font-black mb-3">What Should You Do Next?</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm max-w-lg mx-auto">
            Select your document type below and get structured, actionable guidance in simple language.
          </p>
        </div>

        {/* Doc Type Selector */}
        <div className="grid grid-cols-3 gap-4 mb-10 bg-gray-100 dark:bg-gray-900 rounded-2xl p-2">
          {Object.entries(GUIDANCE).map(([key, val]) => (
            <button key={key} onClick={() => setSelected(key)}
              className={`flex flex-col items-center gap-2 py-4 rounded-xl font-bold text-sm transition-all duration-200 ${
                selected === key
                  ? "bg-white dark:bg-gray-800 shadow-md text-gray-900 dark:text-white"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
              }`}>
              <span className="text-2xl">{val.icon}</span>
              <span className="text-xs sm:text-sm">{key === "fir" ? "FIR" : key === "notice" ? "Legal Notice" : "Agreement"}</span>
            </button>
          ))}
        </div>

        {/* Selected Guidance */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-lg">
          <div className={`px-6 py-5 border-b border-gray-100 dark:border-gray-800 flex items-center gap-3`}>
            <span className="text-3xl">{g.icon}</span>
            <div>
              <h2 className="font-black text-xl">{g.label}</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">{g.steps.length} steps · Follow in order for best results</p>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-0">
              {g.steps.map((step, i) => (
                <div key={i} className="flex gap-4 group">
                  {/* Timeline */}
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 ${c.dot} rounded-xl flex items-center justify-center text-white text-xs font-black shrink-0 shadow-sm`}>
                      {i + 1}
                    </div>
                    {i < g.steps.length - 1 && (
                      <div className={`w-0.5 flex-1 ${c.line} my-1`} />
                    )}
                  </div>
                  {/* Content */}
                  <div className={`pb-6 ${i === g.steps.length - 1 ? "" : ""}`}>
                    <div className="flex flex-wrap items-center gap-3 mb-1.5">
                      <h3 className="font-black text-base text-gray-900 dark:text-white">{step.title}</h3>
                      <span className={`px-2.5 py-0.5 text-xs font-bold rounded-full ${c.badge}`}>{step.time}</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="mt-8 grid sm:grid-cols-3 gap-4">
          <Link to="/chatbot" className="flex items-center justify-center gap-2 py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl transition-colors text-sm">
            💬 Ask AI Chatbot
          </Link>
          <Link to="/lawyers" className="flex items-center justify-center gap-2 py-3.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-800 dark:text-white font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-sm">
            👨‍⚖️ Find a Lawyer
          </Link>
          <Link to="/upload" className="flex items-center justify-center gap-2 py-3.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-800 dark:text-white font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-sm">
            📄 Upload Document
          </Link>
        </div>

        <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/10 rounded-xl border border-yellow-200 dark:border-yellow-800/30 text-center">
          <p className="text-xs text-yellow-700 dark:text-yellow-400 font-medium">
            ⚠️ This guidance is general information only. Every case is unique. Always consult a qualified lawyer before taking legal action.
          </p>
        </div>
      </div>
    </div>
  );
}