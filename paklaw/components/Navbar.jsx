import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Upload Document", to: "/upload" },
  { label: "AI Chatbot", to: "/chatbot" },
  { label: "Legal Guidance", to: "/guidance" },
  { label: "Find Lawyers", to: "/lawyers" },
  { label: "Case History", to: "/history" },
];

export default function Navbar() {
  const { dark, setDark } = useTheme();
  const { user, logout } = useAuth();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-green-200/30 dark:border-green-900/30 bg-white/80 dark:bg-gray-950/80 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-500 to-emerald-700 flex items-center justify-center shadow-lg shadow-green-500/30">
              <span className="text-white font-bold text-base">⚖</span>
            </div>
            <div>
              <span className="font-black text-gray-900 dark:text-white text-lg leading-none">PakLaw</span>
              <span className="block text-[10px] text-green-600 dark:text-green-400 font-semibold tracking-widest uppercase leading-none">AI Assistant</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.to
                    ? "bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300"
                    : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            {/* Dark/Light Toggle */}
            <button
              onClick={() => setDark(!dark)}
              className="relative w-14 h-7 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500/50"
              style={{ background: dark ? "#166534" : "#d1fae5" }}
              aria-label="Toggle theme"
            >
              <span
                className="absolute top-1 left-1 w-5 h-5 rounded-full shadow-md flex items-center justify-center text-[11px] transition-all duration-300"
                style={{
                  transform: dark ? "translateX(28px)" : "translateX(0)",
                  background: dark ? "#22c55e" : "#ffffff",
                }}
              >
                {dark ? "🌙" : "☀️"}
              </span>
            </button>

            {/* Authentication Buttons - Updated with user check */}
            {user ? (
              <div className="hidden sm:flex items-center gap-3">
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  👤 {user.name?.split(" ")[0] || user.name || "User"}
                </span>
                <button
                  onClick={logout}
                  className="px-4 py-1.5 text-sm font-semibold text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hidden sm:block px-4 py-1.5 text-sm font-medium text-green-700 dark:text-green-400 border border-green-300 dark:border-green-700 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/30 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="hidden sm:block px-4 py-1.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors shadow-sm"
                >
                  Register
                </Link>
              </>
            )}

            {/* Hamburger */}
            <button
              className="lg:hidden p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <div className="space-y-1.5 w-5">
                <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
                <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
                <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-96" : "max-h-0"}`}>
        <div className="px-4 pb-4 pt-2 space-y-1 bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === link.to
                  ? "bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300"
                  : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              {link.label}
            </Link>
          ))}
          
          {/* Mobile Menu Authentication Buttons - Updated with user check */}
          {user ? (
            <div className="flex flex-col gap-2 pt-2">
              <div className="px-4 py-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                👤 {user.name?.split(" ")[0] || user.name || "User"}
              </div>
              <button
                onClick={() => {
                  logout();
                  setMenuOpen(false);
                }}
                className="py-2 text-center text-sm font-semibold text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex gap-2 pt-2">
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="flex-1 py-2 text-center text-sm font-medium text-green-700 dark:text-green-400 border border-green-300 dark:border-green-700 rounded-lg"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="flex-1 py-2 text-center text-sm font-semibold text-white bg-green-600 rounded-lg"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}