"use client";

import Link from "next/link";

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="py-3 text-sm text-gray-600">
      <ol className="flex items-center gap-2">
        <li>
          <Link href="/" className="hover:underline">Home</Link>
        </li>
        {items.map((item, idx) => (
          <li key={idx} className="flex items-center gap-2">
            <span className="text-gray-400">/</span>
            {item.href ? (
              <Link href={item.href} className="hover:underline">{item.name}</Link>
            ) : (
              <span aria-current="page" className="font-medium text-gray-900">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
