"use client";

import Link from "next/link";

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumb">
      <Link href="/">Home</Link>
      {items.map((item, idx) => (
        <span key={idx}>
          <span className="sep">/</span>
          {item.href ? <Link href={item.href}>{item.name}</Link> : <span style={{ color: "#1a1a2e", fontWeight: 600 }}>{item.name}</span>}
        </span>
      ))}
    </nav>
  );
}
