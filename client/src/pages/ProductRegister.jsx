import { useState } from "react";
import { ethers } from "ethers";
import Navbar from "../components/Navbar.jsx";
import api from "../services/api.js";
import { registerProductOnChain } from "../services/contract.js";

const ProductRegister = () => {
  const [form, setForm] = useState({ title: "", description: "", sku: "" });
  const [product, setProduct] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      if (!window.ethereum) throw new Error("Install MetaMask to register on Ethereum.");
      await window.ethereum.request({ method: "eth_requestAccounts" });

      const productHash = ethers.keccak256(ethers.toUtf8Bytes(`${form.sku}:${form.title}`));
      const onChainId = await registerProductOnChain(productHash, form.sku);
      if (!onChainId) throw new Error("Failed to register product on blockchain.");

      const response = await api.post("/products/register", { ...form, productId: onChainId });
      setProduct(response.data.product);
      setMessage("Product registered successfully with blockchain ID " + onChainId + ".");
    } catch (error) {
      setMessage(error.message || "Unable to create product.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-10 lg:px-12">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl shadow-slate-950/20">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-white">Register New Product</h1>
              <p className="mt-2 text-slate-400">Submit product metadata to generate blockchain-ready QR verification.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 grid gap-6 rounded-3xl border border-slate-800 bg-slate-950 p-6">
            <div>
              <label className="mb-2 block text-sm text-slate-300">Product Title</label>
              <input value={form.title} required onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-cyan-500" />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-300">SKU / Product Code</label>
              <input value={form.sku} required onChange={(e) => setForm({ ...form, sku: e.target.value })} className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-cyan-500" />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-300">Description</label>
              <textarea value={form.description} rows="4" onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-cyan-500"></textarea>
            </div>
            <button disabled={loading} type="submit" className="w-full rounded-3xl bg-cyan-500 px-6 py-3 text-white transition hover:bg-cyan-400 disabled:opacity-50">
              {loading ? "Registering..." : "Register Product"}
            </button>
          </form>

          {message && <p className="mt-6 text-slate-300">{message}</p>}
          {product && (
            <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-950 p-6 text-slate-100">
              <h2 className="mb-4 text-xl font-semibold text-white">Product QR Code</h2>
              <div className="rounded-3xl bg-slate-900 p-4">
                <img src={product.qrCodeUrl} alt="Product QR" className="mx-auto max-w-full" />
              </div>
              <p className="mt-4 text-sm text-slate-400">Product ID: {product.productId}</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ProductRegister;
