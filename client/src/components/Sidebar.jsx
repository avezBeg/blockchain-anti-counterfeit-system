import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="w-full max-w-xs rounded-3xl border border-slate-800 bg-slate-900 p-4 shadow-xl shadow-slate-950/30">
      <div className="mb-6 text-slate-300">
        <h2 className="text-lg font-semibold text-white">Quick Navigation</h2>
        <p className="text-sm text-slate-400">Access product workflows, scans, and analytics.</p>
      </div>
      <div className="flex flex-col gap-3">
        <Link className="rounded-2xl bg-slate-800 px-4 py-3 text-slate-100 transition hover:bg-cyan-500 hover:text-slate-950" to="/product/register">
          Add Product
        </Link>
        <Link className="rounded-2xl bg-slate-800 px-4 py-3 text-slate-100 transition hover:bg-cyan-500 hover:text-slate-950" to="/verify">
          QR Verification
        </Link>
        <Link className="rounded-2xl bg-slate-800 px-4 py-3 text-slate-100 transition hover:bg-cyan-500 hover:text-slate-950" to="/analytics">
          Analytics
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
