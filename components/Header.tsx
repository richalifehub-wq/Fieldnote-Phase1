"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const departments = [
  { slug: "electronics", name: "Electronics" },
  { slug: "mobiles-accessories", name: "Mobiles & Accessories" },
  { slug: "fashion", name: "Fashion" },
  { slug: "mens-wear", name: "Men's Wear" },
  { slug: "home-kitchen", name: "Home & Kitchen" },
  { slug: "under-999", name: "Under ₹999" },
  { slug: "under-499", name: "Under ₹499" },
];

export function Header() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <>
      <div className="bg-[#0a1628] text-[#b0b8c1] text-xs py-1">
        <div className="max-w-[1400px] mx-auto px-6 flex justify-between items-center">
          <span>🔥 Today's Best Deals — Up to 80% Off</span>
          <div className="hidden md:flex gap-4">
            <a href="/categories" className="hover:text-white transition">All Categories</a>
            <a href="/search" className="hover:text-white transition">View All Deals</a>
            <a href="/blog" className="hover:text-white transition">Blog</a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="header-inner">
          <Link href="/" className="logo">
            Field<span>note</span>
          </Link>

          <form onSubmit={handleSearch} className="search-bar">
            <select aria-label="Department">
              <option value="">All</option>
              {departments.map((d) => (
                <option key={d.slug} value={d.slug}>{d.name}</option>
              ))}
            </select>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for deals, brands, products..."
              aria-label="Search deals"
            />
            <button type="submit" aria-label="Search">🔍</button>
          </form>

          <nav className="nav-links">
            <a href="/" className="hidden sm:inline">Home</a>
            <a href="/categories" className="hidden sm:inline">Categories</a>
            <a href="/blog" className="hidden sm:inline">Blog</a>
            <a href="/search" className="hidden sm:inline">Search</a>
            <Link href="/admin" className="nav-deals">Admin</Link>
          </nav>
        </div>

        <div className="dept-bar">
          <div className="dept-inner">
            {departments.map((d) => (
              <a key={d.slug} href={`/categories/${d.slug}`}>{d.name}</a>
            ))}
          </div>
        </div>
      </header>
    </>
  );
}
