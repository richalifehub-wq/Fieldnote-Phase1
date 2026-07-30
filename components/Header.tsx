"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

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
    <header className="bg-deal-primary text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        <Link href="/" className="font-bold text-xl tracking-tight">
          Fieldnote
        </Link>

        <form onSubmit={handleSearch} className="flex-1 max-w-2xl">
          <div className="flex">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search deals..."
              className="flex-1 rounded-l px-4 py-2 text-black focus:outline-none"
            />
            <button
              type="submit"
              className="bg-deal-accent text-black font-semibold px-4 py-2 rounded-r hover:brightness-110 transition"
            >
              Search
            </button>
          </div>
        </form>

        <nav className="hidden md:flex items-center gap-4 text-sm">
          <Link href="/categories/electronics" className="hover:underline">
            Electronics
          </Link>
          <Link href="/categories/mobiles-accessories" className="hover:underline">
            Mobiles
          </Link>
          <Link href="/categories/mens-wear" className="hover:underline">
            Fashion
          </Link>
          <Link href="/categories/home-kitchen" className="hover:underline">
            Home
          </Link>
          <Link href="/admin" className="bg-deal-badge px-3 py-1 rounded text-white font-semibold">
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
