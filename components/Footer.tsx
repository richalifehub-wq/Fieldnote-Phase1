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
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <h4>Fieldnote</h4>
          <p style={{ fontSize: "0.82rem" }}>Daily curated Amazon deals, lightning discounts, and affiliate recommendations. Save more, shop smarter.</p>
        </div>
        <div>
          <h4>Shop</h4>
          {categories.map((c) => (
            <a key={c.slug} href={`/categories/${c.slug}`}>{c.name}</a>
          ))}
          <a href="/search">Search Deals</a>
        </div>
        <div>
          <h4>Company</h4>
          <a href="/blog">Blog</a>
          <a href="/admin">Admin</a>
          <a href="/sitemap.xml">Sitemap</a>
        </div>
        <div>
          <h4>Disclosure</h4>
          <p style={{ fontSize: "0.78rem" }}>As an Amazon Associate, Fieldnote earns from qualifying purchases. Prices and availability are accurate as of the date/time indicated on Amazon and are subject to change.</p>
        </div>
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} Fieldnote. All rights reserved. | Powered by Amazon Associates
      </div>
    </footer>
  );
}
