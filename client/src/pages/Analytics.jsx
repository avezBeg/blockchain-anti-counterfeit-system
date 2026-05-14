import { useEffect, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import api from "../services/api.js";

const Analytics = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/dashboard/stats").then((res) => setStats(res.data)).catch(console.error);
  }, []);

  return (
    <div>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10 lg:px-12">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl shadow-slate-950/20">
          <h1 className="text-3xl font-semibold text-white">Analytics Dashboard</h1>
          <p className="mt-2 text-slate-400">Fast metrics for counterfeit detection, scans, and product health.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {stats ? (
              [
                { title: "Users", value: stats.totalUsers },
                { title: "Products", value: stats.totalProducts },
                { title: "Verifications", value: stats.totalVerifications },
                { title: "Genuine", value: stats.genuineCount },
                { title: "Counterfeit", value: stats.counterfeitCount },
                { title: "Transactions", value: stats.totalTransactions }
              ].map((card) => (
                <div key={card.title} className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-400">{card.title}</p>
                  <p className="mt-4 text-3xl font-semibold text-white">{card.value}</p>
                </div>
              ))
            ) : (
              <p className="text-slate-300">Loading analytics...</p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Analytics;
