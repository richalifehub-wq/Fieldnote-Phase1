"use client";

import Link from "next/link";

const categories = [
  { slug: "electronics", name: "Electronics" },
  { slug: "mobiles-accessories", name: "Mobiles & Accessories" },
  { slug: "fashion", name: "Fashion" },
  { slug: "mens-wear", name: "Men's Wear" },
  { slug: "home-kitchen", name: "Home & Kitchen" },
];

export function Footer() {
  return (
    <footer className="mt-16 border-t bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm text-gray-700">
        <div>
          <h3 className="font-bold text-black mb-2 text-lg">Fieldnote</h3>
          <p className="text-gray-600">Daily curated Amazon deals, lightning discounts, and affiliate recommendations. Save more, shop smarter.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-2 text-gray-900">Shop</h4>
          <ul className="space-y-1">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/categories/${c.slug}`} className="hover:underline text-gray-600">{c.name}</Link>
              </li>
            ))}
            <li><Link href="/search" className="hover:underline text-gray-600">Search Deals</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2 text-gray-900">Company</h4>
          <ul className="space-y-1">
            <li><Link href="/blog" className="hover:underline text-gray-600">Blog</Link></li>
            <li><Link href="/admin" className="hover:underline text-gray-600">Admin</Link></li>
            <li><Link href="/sitemap.xml" className="hover:underline text-gray-600">Sitemap</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2 text-gray-900">Amazon Disclosure</h4>
          <p className="text-gray-600 text-xs">As an Amazon Associate, Fieldnote earns from qualifying purchases. We only link to products we genuinely believe offer value. Prices and availability are accurate as of the date/time indicated on Amazon and are subject to change.</p>
        </div>
      </div>
      <div className="border-t px-4 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Fieldnote. All rights reserved. | Powered by Amazon Associates
      </div>
    </footer>
  );
}
