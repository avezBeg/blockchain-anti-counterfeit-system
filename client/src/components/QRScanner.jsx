import { useState, useEffect } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

const QRScanner = ({ onScan }) => {
  const [error, setError] = useState(null);
  const [scanning, setScanning] = useState(true);

  useEffect(() => {
    if (!scanning) return;
    const scanner = new Html5QrcodeScanner("qr-reader", {
      fps: 10,
      qrbox: { width: 250, height: 250 },
      rememberLastUsedCamera: true
    }, false);

    scanner.render(
      (decodedText) => {
        onScan(decodedText);
        scanner.clear();
        setScanning(false);
      },
      (error) => {
        if (!error.includes("NotFoundException")) {
          console.warn("QR scan warning:", error);
        }
      }
    );

    return () => {
      scanner.clear().catch(() => {});
    };
  }, [scanning, onScan]);

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-4 shadow-xl shadow-slate-950/20">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Scan QR Code</h3>
        {error && <span className="text-sm text-rose-400">{error}</span>}
      </div>
      <div className="rounded-3xl overflow-hidden">
        <div id="qr-reader" style={{ width: "100%", borderRadius: 24 }}></div>
      </div>
      {!scanning && (
        <button onClick={() => setScanning(true)} className="mt-4 w-full rounded-2xl bg-cyan-500 px-4 py-2 text-slate-950 hover:bg-cyan-400">
          Scan Again
        </button>
      )}
    </div>
  );
};

export default QRScanner;
