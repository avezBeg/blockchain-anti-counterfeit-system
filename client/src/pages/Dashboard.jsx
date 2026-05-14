import { useEffect, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";
import DashboardCard from "../components/DashboardCard.jsx";
import ProductTable from "../components/ProductTable.jsx";
import api from "../services/api.js";
import { FaShieldAlt, FaBoxOpen, FaChartLine, FaFingerprint } from "react-icons/fa";

const Dashboard = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/products").then((res) => setProducts(res.data.products)).catch(console.error);
  }, []);

  return (
    <div>
      <Navbar />
      <main className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 lg:px-12">
        <div className="grid gap-6 xl:grid-cols-4">
          <DashboardCard title="Products" value={products.length} icon={<FaBoxOpen size={24} />} subtitle="Registered product items." />
          <DashboardCard title="Scans" value={18} icon={<FaFingerprint size={24} />} subtitle="Recent verification scans." />
          <DashboardCard title="Analytics" value={12} icon={<FaChartLine size={24} />} subtitle="Live counterfeit alerts." />
          <DashboardCard title="Security" value="Blockchain" icon={<FaShieldAlt size={24} />} subtitle="Smart contract tracking enabled." />
        </div>
        <div className="grid gap-8 xl:grid-cols-[280px_1fr]">
          <Sidebar />
          <section className="space-y-6">
            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl shadow-slate-950/20">
              <h2 className="text-2xl font-semibold text-white">Latest Products</h2>
              <p className="mt-2 text-slate-400">Track ownership and counterfeit status at a glance.</p>
            </div>
            <ProductTable products={products} />
          </section>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
