import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm]   = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }
    setError("");
    const res = await login(form.email, form.password);
    if (res.success) {
      setSuccess(true);
      setTimeout(() => navigate("/"), 1200);
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white flex items-center justify-center pt-16 px-4">
      <div className="w-full max-w-md">

        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-700 flex items-center justify-center mx-auto mb-4 shadow-xl shadow-green-500/30 text-2xl">
            ⚖️
          </div>
          <h1 className="text-3xl font-black">Welcome Back</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Login to your PakLaw account</p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xl p-8">
          {success ? (
            <div className="text-center py-6">
              <div className="text-5xl mb-4">✅</div>
              <h3 className="font-black text-xl mb-2">Login Successful!</h3>
              <p className="text-gray-500 text-sm">Redirecting to dashboard...</p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5">
              {error && (
                <div className="px-4 py-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-sm font-medium">
                  ⚠️ {error}
                </div>
              )}
              <div>
                <label className="block text-sm font-bold mb-2 text-gray-700 dark:text-gray-300">Email Address</label>
                <input name="email" type="email" value={form.email} onChange={handle}
                  placeholder="you@email.com"
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/40 placeholder-gray-400" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2 text-gray-700 dark:text-gray-300">Password</label>
                <input name="password" type="password" value={form.password} onChange={handle}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/40 placeholder-gray-400" />
              </div>
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded accent-green-600" />
                  <span className="text-gray-600 dark:text-gray-400">Remember me</span>
                </label>
                <span className="text-green-600 dark:text-green-400 font-semibold cursor-pointer hover:underline">
                  Forgot password?
                </span>
              </div>
              <button type="submit" disabled={loading}
                className="w-full py-3.5 bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-black rounded-xl transition-all shadow-lg shadow-green-600/20 text-base flex items-center justify-center gap-2">
                {loading ? <><span className="animate-spin inline-block">⚙️</span> Logging in...</> : "Login →"}
              </button>
              <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                Don't have an account?{" "}
                <Link to="/register" className="text-green-600 dark:text-green-400 font-bold hover:underline">Register free</Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}