import { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import QRScanner from "../components/QRScanner.jsx";
import api from "../services/api.js";

const VerifyPage = () => {
  const [scanData, setScanData] = useState(null);
  const [result, setResult] = useState(null);
  const [status, setStatus] = useState("");

  const handleScan = async (text) => {
    if (!text) return;
    try {
      setStatus("Verifying product...");
      const payload = JSON.parse(text);
      setScanData(payload);
      const response = await api.post("/verify", { productId: payload.productId, sku: payload.sku });
      setResult(response.data);
      setStatus("Verification complete");
    } catch (error) {
      setStatus("Verification failed");
      setResult({ result: error.response?.data?.result || "NotFound", message: error.response?.data?.message });
    }
  };

  return (
    <div>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl shadow-slate-950/20">
            <h1 className="text-3xl font-semibold text-white">Customer Verification</h1>
            <p className="mt-2 text-slate-400">Scan a product QR code to confirm authenticity using blockchain data.</p>
            <div className="mt-8">
              <QRScanner onScan={handleScan} />
            </div>
            <div className="mt-6 rounded-3xl border border-slate-800 bg-slate-950 p-5">
              <p className="text-sm text-slate-400">Status</p>
              <p className="mt-2 text-lg font-semibold text-white">{status || "Awaiting scan..."}</p>
              {result && (
                <div className="mt-4 rounded-3xl bg-slate-900 p-4 text-slate-100">
                  <p className="text-sm text-slate-400">Result: {result.result}</p>
                  {result.onChain !== undefined && <p className="mt-2 text-sm">On-chain verified: {String(result.onChain)}</p>}
                  {result.message && <p className="mt-2 text-sm text-slate-300">{result.message}</p>}
                </div>
              )}
            </div>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl shadow-slate-950/20">
            <h2 className="text-2xl font-semibold text-white">How it works</h2>
            <ul className="mt-6 space-y-4 text-slate-300">
              <li>1. Scan the product QR code.</li>
              <li>2. Decode product metadata and SKU.</li>
              <li>3. Verify details against blockchain smart contract.</li>
              <li>4. Display genuine or counterfeit status immediately.</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default VerifyPage;
