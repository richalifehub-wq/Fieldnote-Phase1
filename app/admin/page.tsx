"use client";

import { useState, useEffect } from "react";

export default function AdminPage() {
  const [products, setProducts] = useState<{ id: string; title: string; category: string; discountPercent: number; status: string }[]>([]);
  const [filter, setFilter] = useState<"all" | "pending_review" | "published" | "expired" | "rejected">("all");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const load = async () => {
    const res = await fetch("/api/admin/products");
    const data = await res.json();
    setProducts(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id: string, status: string) => {
    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    const data = await res.json();
    setProducts(data.products);
    setMessage(`Product ${id} moved to ${status}`);
    setTimeout(() => setMessage(""), 3000);
  };

  const filtered = filter === "all" ? products : products.filter((p) => p.status === filter);

  if (loading) return <div className="page-container py-6">Loading...</div>;

  return (
    <div className="page-container">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      {message && <div className="mb-4 text-sm text-green-700 bg-green-50 border border-green-200 rounded px-4 py-2">{message}</div>}
      <div className="mb-4 flex gap-2 flex-wrap">
        {(["all", "pending_review", "published", "expired", "rejected"] as const).map((s) => (
          <button key={s} onClick={() => setFilter(s)} className={`px-3 py-1 rounded text-sm border ${filter === s ? "bg-[#131921] text-white border-[#131921]" : "bg-white hover:bg-gray-100 border-gray-300"}`}>{s.replace("_", " ")}</button>
        ))}
      </div>
      <div className="overflow-x-auto bg-white rounded-lg shadow-sm">
        <table className="admin-table">
          <thead><tr>
            <th>Title</th><th>Category</th><th>Discount</th><th>Status</th><th>Actions</th>
          </tr></thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td><a href={`/product/${p.id}`} className="text-blue-600 hover:underline">{p.title}</a></td>
                <td>{p.category}</td>
                <td>{p.discountPercent}%</td>
                <td><span className={`badge-status badge-${p.status}`}>{p.status}</span></td>
                <td>
                  <div className="flex gap-2">
                    {p.status !== "published" && <button onClick={() => updateStatus(p.id, "published")} className="px-3 py-1 border rounded text-sm hover:bg-green-50">Publish</button>}
                    {p.status !== "rejected" && <button onClick={() => updateStatus(p.id, "rejected")} className="px-3 py-1 border rounded text-sm hover:bg-red-50">Reject</button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
