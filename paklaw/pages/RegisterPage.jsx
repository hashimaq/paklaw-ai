import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const USER_TYPES = ["Ordinary Citizen", "Student", "Small Business Owner", "Lawyer (Testing)"];

export default function RegisterPage() {
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm]   = useState({ name: "", email: "", password: "", confirm: "", userType: "Ordinary Citizen", consent: false });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handle = (e) => {
    const val = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: val });
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password || !form.confirm) {
      setError("Please fill in all fields."); return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters."); return;
    }
    if (form.password !== form.confirm) {
      setError("Passwords do not match."); return;
    }
    if (!form.consent) {
      setError("Please agree to the privacy policy."); return;
    }
    setError("");
    const res = await register({
      name:     form.name,
      email:    form.email,
      password: form.password,
      userType: form.userType,
      consent:  form.consent,
    });
    if (res.success) {
      setSuccess(true);
      setTimeout(() => navigate("/upload"), 1500);
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white flex items-center justify-center pt-16 px-4 py-10">
      <div className="w-full max-w-md">

        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-700 flex items-center justify-center mx-auto mb-4 shadow-xl shadow-green-500/30 text-2xl">
            ⚖️
          </div>
          <h1 className="text-3xl font-black">Create Account</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Join PakLaw AI Assistant — it's free</p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xl p-8">
          {success ? (
            <div className="text-center py-6">
              <div className="text-5xl mb-4">🎉</div>
              <h3 className="font-black text-xl mb-2">Account Created!</h3>
              <p className="text-gray-500 text-sm">Redirecting to upload page...</p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              {error && (
                <div className="px-4 py-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-sm font-medium">
                  ⚠️ {error}
                </div>
              )}
              {[
                { name: "name",     label: "Full Name",        type: "text",     ph: "Muhammad Ali" },
                { name: "email",    label: "Email Address",    type: "email",    ph: "you@email.com" },
                { name: "password", label: "Password",         type: "password", ph: "Min. 6 characters" },
                { name: "confirm",  label: "Confirm Password", type: "password", ph: "Repeat password" },
              ].map(f => (
                <div key={f.name}>
                  <label className="block text-sm font-bold mb-1.5 text-gray-700 dark:text-gray-300">{f.label}</label>
                  <input name={f.name} type={f.type} value={form[f.name]} onChange={handle} placeholder={f.ph}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/40 placeholder-gray-400" />
                </div>
              ))}
              <div>
                <label className="block text-sm font-bold mb-1.5 text-gray-700 dark:text-gray-300">I am a...</label>
                <select name="userType" value={form.userType} onChange={handle}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/40">
                  {USER_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" name="consent" checked={form.consent} onChange={handle}
                  className="w-4 h-4 mt-0.5 rounded accent-green-600 shrink-0" />
                <span className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  I agree that my uploaded documents will be processed securely and not shared with third parties. PakLaw provides information only — not legal advice.
                </span>
              </label>
              <button type="submit" disabled={loading}
                className="w-full py-3.5 bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-black rounded-xl transition-all shadow-lg shadow-green-600/20 text-base flex items-center justify-center gap-2 mt-2">
                {loading
                  ? <><span className="animate-spin inline-block">⚙️</span> Creating account...</>
                  : "Create Free Account →"}
              </button>
              <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                Already have an account?{" "}
                <Link to="/login" className="text-green-600 dark:text-green-400 font-bold hover:underline">Login</Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}