import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const Navbar = () => {
  const { user, logout } = useAuth();
  return (
    <header className="flex items-center justify-between gap-4 bg-slate-900 px-6 py-4 shadow-lg shadow-slate-900/50">
      <Link to="/dashboard" className="text-xl font-bold text-cyan-400">
        AntiCounterfeit
      </Link>
      <nav className="flex flex-wrap items-center gap-3 text-slate-300">
        <Link to="/dashboard" className="hover:text-white">Dashboard</Link>
        <Link to="/product/register" className="hover:text-white">Register</Link>
        <Link to="/verify" className="hover:text-white">Verify</Link>
        <Link to="/analytics" className="hover:text-white">Analytics</Link>
        {user?.role === "Admin" && <Link to="/admin" className="hover:text-white">Admin</Link>}
        {user ? (
          <button onClick={logout} className="rounded-xl bg-cyan-500 px-4 py-2 text-slate-950 transition hover:bg-cyan-400">
            Logout
          </button>
        ) : (
          <Link to="/login" className="rounded-xl bg-cyan-500 px-4 py-2 text-slate-950 hover:bg-cyan-400">
            Login
          </Link>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
