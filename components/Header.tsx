"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const departments = [
  { slug: "electronics", name: "Electronics" },
  { slug: "mobiles-accessories", name: "Mobiles" },
  { slug: "fashion", name: "Fashion" },
  { slug: "mens-wear", name: "Men's Wear" },
  { slug: "home-kitchen", name: "Home & Kitchen" },
];

export function Header() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      setQuery("");
    }
  };

  return (
    <>
      <div className="hero-gradient text-white text-xs py-1">
        <div className="max-w-7xl mx-auto px-4 flex gap-4 overflow-x-auto">
          <span className="whitespace-nowrap cursor-pointer hover:underline">Today's Deals</span>
          <span className="whitespace-nowrap cursor-pointer hover:underline">Customer Service</span>
          <span className="whitespace-nowrap cursor-pointer hover:underline">Registry</span>
          <span className="whitespace-nowrap cursor-pointer hover:underline">Gift Cards</span>
          <span className="whitespace-nowrap cursor-pointer hover:underline">Sell</span>
        </div>
      </div>
      <header className="amazon-header text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">
          <Link href="/" className="flex items-center gap-1">
            <span className="text-white text-2xl font-bold tracking-tight">Fieldnote</span>
            <span className="text-deal-accent text-xs font-semibold ml-1 hidden sm:inline">Deals</span>
          </Link>

          <form onSubmit={handleSearch} className="amazon-search flex-1">
            <select className="bg-gray-200 text-gray-700 px-2 py-2 border-r border-gray-300 text-sm rounded-l focus:outline-none cursor-pointer">
              <option>All</option>
              {departments.map((d) => (
                <option key={d.slug} value={d.slug}>{d.name}</option>
              ))}
            </select>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for deals, products, brands..."
              className="flex-1 px-4 py-2 text-gray-900 text-sm focus:outline-none"
            />
            <button type="submit" className="bg-amazon-orange px-5 py-2 text-white font-bold text-sm rounded-r hover:bg-orange-600 transition">
              🔍
            </button>
          </form>

          <nav className="hidden md:flex items-center gap-4 text-xs">
            <Link href="/" className="text-white font-medium hover:underline">Home</Link>
            <Link href="/categories" className="text-gray-300 hover:text-white hover:underline">Categories</Link>
            <Link href="/blog" className="text-gray-300 hover:text-white hover:underline">Blog</Link>
            <Link href="/admin" className="bg-deal-badge px-3 py-1 rounded text-white font-semibold hover:bg-red-700 transition">
              Admin
            </Link>
          </nav>
        </div>

        <div className="border-t border-gray-700">
          <div className="max-w-7xl mx-auto px-4 py-1.5 flex gap-4 overflow-x-auto text-xs">
            {departments.map((d) => (
              <Link key={d.slug} href={`/categories/${d.slug}`} className="text-gray-300 hover:text-white whitespace-nowrap hover:underline">
                {d.name}
              </Link>
            ))}
          </div>
        </div>
      </header>
    </>
  );
}
