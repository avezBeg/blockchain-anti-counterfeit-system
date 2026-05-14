const DashboardCard = ({ title, value, icon, subtitle }) => {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl shadow-slate-950/20">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">{title}</p>
          <p className="mt-3 text-3xl font-semibold text-white">{value}</p>
        </div>
        <div className="rounded-3xl bg-cyan-500/15 p-4 text-cyan-300">{icon}</div>
      </div>
      {subtitle && <p className="mt-4 text-sm text-slate-400">{subtitle}</p>}
    </div>
  );
};

export default DashboardCard;
