import { useEffect, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import api from "../services/api.js";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/dashboard/stats").then((res) => setStats(res.data)).catch(console.error);
  }, []);

  return (
    <div>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10 lg:px-12">
        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl shadow-slate-950/20">
          <h1 className="text-3xl font-semibold text-white">Admin Panel</h1>
          <p className="mt-2 text-slate-400">Manage users, monitor counterfeit incidents, and view blockchain health.</p>
          {stats ? (
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Users</p>
                <p className="mt-4 text-3xl font-semibold text-white">{stats.totalUsers}</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Products</p>
                <p className="mt-4 text-3xl font-semibold text-white">{stats.totalProducts}</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Counterfeits</p>
                <p className="mt-4 text-3xl font-semibold text-white">{stats.counterfeitCount}</p>
              </div>
            </div>
          ) : (
            <p className="mt-6 text-slate-300">Loading admin metrics...</p>
          )}
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;
