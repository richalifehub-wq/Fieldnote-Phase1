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

  useEffect(() => {
    load();
  }, []);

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

  if (loading) {
    return <div className="max-w-7xl mx-auto px-4 py-6">Loading...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      {message && <div className="mb-4 text-sm text-green-700 bg-green-50 border border-green-200 rounded px-4 py-2">{message}</div>}
      <div className="mb-4 flex gap-2">
        {(["all", "pending_review", "published", "expired", "rejected"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1 rounded text-sm border ${filter === s ? "bg-black text-white border-black" : "bg-white hover:bg-gray-50"}`}
          >
            {s.replace("_", " ")}
          </button>
        ))}
      </div>
      <div className="overflow-x-auto border rounded">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-4 py-2">Title</th>
              <th className="text-left px-4 py-2">Category</th>
              <th className="text-left px-4 py-2">Discount</th>
              <th className="text-left px-4 py-2">Status</th>
              <th className="text-left px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-t">
                <td className="px-4 py-2 max-w-xs truncate">
                  <a href={`/product/${p.id}`} className="text-blue-600 hover:underline">{p.title}</a>
                </td>
                <td className="px-4 py-2">{p.category}</td>
                <td className="px-4 py-2">{p.discountPercent}%</td>
                <td className="px-4 py-2">{p.status}</td>
                <td className="px-4 py-2">
                  <div className="flex gap-1">
                    {p.status !== "published" && (
                      <button onClick={() => updateStatus(p.id, "published")} className="px-2 py-1 border rounded hover:bg-gray-50">Publish</button>
                    )}
                    {p.status !== "rejected" && (
                      <button onClick={() => updateStatus(p.id, "rejected")} className="px-2 py-1 border rounded hover:bg-gray-50">Reject</button>
                    )}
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
