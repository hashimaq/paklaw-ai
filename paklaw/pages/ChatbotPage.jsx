import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const FAQS = [
  "What is an FIR?",
  "What are my rights if an FIR is filed against me?",
  "How do I apply for bail?",
  "What does PPC Section 420 mean?",
  "Can I cancel a legal notice?",
  "What is the time limit to respond to a legal notice?",
  "What is an agreement / contract?",
  "Is PakLaw a replacement for a lawyer?",
];

export default function ChatbotPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([
    { from: "bot", text: "Assalam-o-Alaikum! I am PakLaw AI — your legal information assistant.\n\nI can help you understand FIRs, legal notices, agreements, and general Pakistani law in simple language.\n\n⚠️ I provide information only — not legal advice. Always consult a qualified lawyer for legal decisions." }
  ]);
  const [input, setInput]   = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const sendMessage = async (text) => {
    const q = (text || input).trim();
    if (!q) return;
    setInput("");
    setMessages(prev => [...prev, { from: "user", text: q }]);
    setTyping(true);

    try {
      if (user) {
        // Real API call
        const res = await api.post("/chatbot/message", { message: q });
        setMessages(prev => [...prev, { from: "bot", text: res.data.botReply }]);
      } else {
        // Guest fallback — basic local reply
        await new Promise(r => setTimeout(r, 800));
        setMessages(prev => [...prev, {
          from: "bot",
          text: "Please login or register to use the AI chatbot and get detailed legal information.",
        }]);
      }
    } catch {
      setMessages(prev => [...prev, {
        from: "bot",
        text: "Sorry, I could not connect to the server. Please check your connection and try again.",
      }]);
    } finally {
      setTyping(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white pt-16 flex flex-col">
      <div className="max-w-4xl mx-auto w-full px-4 flex flex-col flex-1 py-6">

        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-gradient-to-br from-green-500 to-emerald-700 rounded-xl flex items-center justify-center text-xl shadow-lg">⚖️</div>
            <div>
              <h1 className="font-black text-lg">PakLaw AI Chatbot</h1>
              <div className="flex items-center gap-1.5 text-xs text-green-600 dark:text-green-400 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                Online · Legal Assistant
              </div>
            </div>
          </div>
          {!user && (
            <Link to="/login" className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-bold rounded-xl transition-colors">
              Login to Chat
            </Link>
          )}
        </div>

        {/* FAQ Quick Buttons */}
        <div className="mb-4">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Quick Questions</p>
          <div className="flex flex-wrap gap-2">
            {FAQS.map(q => (
              <button key={q} onClick={() => sendMessage(q)}
                className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 hover:bg-green-100 dark:hover:bg-green-900/30 hover:text-green-700 dark:hover:text-green-400 text-gray-700 dark:text-gray-300 rounded-xl text-xs font-semibold transition-colors border border-transparent hover:border-green-200 dark:hover:border-green-800">
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Window */}
        <div className="flex-1 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-y-auto p-4 space-y-4 min-h-[400px] max-h-[500px]">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-3 ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
              {msg.from === "bot" && (
                <div className="w-8 h-8 bg-green-100 dark:bg-green-900/40 rounded-xl flex items-center justify-center text-sm shrink-0">⚖️</div>
              )}
              <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                msg.from === "user"
                  ? "bg-green-600 text-white rounded-br-sm"
                  : "bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-bl-sm"
              }`}>
                {msg.text}
              </div>
              {msg.from === "user" && (
                <div className="w-8 h-8 bg-green-600 rounded-xl flex items-center justify-center text-white text-sm shrink-0">👤</div>
              )}
            </div>
          ))}
          {typing && (
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/40 rounded-xl flex items-center justify-center text-sm shrink-0">⚖️</div>
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-4 py-3 rounded-2xl rounded-bl-sm flex items-center gap-1.5">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="mt-4 flex gap-3">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && !typing && sendMessage()}
            placeholder={user ? "Ask about FIRs, legal notices, or agreements..." : "Login to use the chatbot..."}
            disabled={!user}
            className="flex-1 px-5 py-3.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/40 placeholder-gray-400 disabled:opacity-60 disabled:cursor-not-allowed"
          />
          <button onClick={() => sendMessage()} disabled={!input.trim() || typing || !user}
            className="px-6 py-3.5 bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-colors text-sm flex items-center gap-2">
            Send →
          </button>
        </div>

        <p className="text-center text-xs text-gray-400 mt-3">
          ⚠️ PakLaw provides information only — not legal advice. Always consult a qualified lawyer.
        </p>
      </div>
    </div>
  );
}