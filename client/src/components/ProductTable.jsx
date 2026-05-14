const ProductTable = ({ products }) => {
  return (
    <div className="overflow-x-auto rounded-3xl border border-slate-800 bg-slate-900 p-4 shadow-xl shadow-slate-950/20">
      <table className="min-w-full divide-y divide-slate-800 text-left text-sm text-slate-200">
        <thead>
          <tr>
            <th className="px-4 py-3 uppercase tracking-[0.12em] text-slate-400">Product</th>
            <th className="px-4 py-3 uppercase tracking-[0.12em] text-slate-400">SKU</th>
            <th className="px-4 py-3 uppercase tracking-[0.12em] text-slate-400">Owner</th>
            <th className="px-4 py-3 uppercase tracking-[0.12em] text-slate-400">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {products.map((product) => (
            <tr key={product._id} className="hover:bg-slate-900/80">
              <td className="px-4 py-4">{product.title}</td>
              <td className="px-4 py-4">{product.sku}</td>
              <td className="px-4 py-4">{product.currentOwner?.name || "--"}</td>
              <td className="px-4 py-4 text-cyan-300">{product.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
