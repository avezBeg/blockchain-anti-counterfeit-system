import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../services/auth.js";
import { useAuth } from "../hooks/useAuth";

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "Manufacturer" });
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const result = await registerUser(form);
      login(result);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-3xl items-center justify-center px-4 py-10">
      <div className="w-full rounded-3xl bg-slate-900 p-10 shadow-2xl shadow-slate-950/50">
        <h1 className="text-4xl font-bold text-white">Create Your Account</h1>
        <p className="mt-2 text-slate-400">Sign up as a Manufacturer, Distributor, Retailer, or Customer.</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div>
            <label className="mb-2 block text-sm text-slate-300">Name</label>
            <input type="text" value={form.name} required onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-cyan-500" />
          </div>
          <div>
            <label className="mb-2 block text-sm text-slate-300">Email</label>
            <input type="email" value={form.email} required onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-cyan-500" />
          </div>
          <div>
            <label className="mb-2 block text-sm text-slate-300">Password</label>
            <input type="password" value={form.password} required onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-cyan-500" />
          </div>
          <div>
            <label className="mb-2 block text-sm text-slate-300">Role</label>
            <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-cyan-500">
              <option>Manufacturer</option>
              <option>Distributor</option>
              <option>Retailer</option>
              <option>Customer</option>
            </select>
          </div>
          {error && <p className="text-sm text-rose-400">{error}</p>}
          <button type="submit" className="w-full rounded-3xl bg-cyan-500 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-cyan-400">
            Register
          </button>
        </form>
        <p className="mt-6 text-sm text-slate-400">
          Already registered? <Link to="/login" className="text-cyan-400">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
