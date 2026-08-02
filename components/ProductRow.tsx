import Link from "next/link";
import type { Product } from "@/types";

export function ProductRow({ title, products, categorySlug }: { title: string; products: Product[]; categorySlug: string }) {
  if (!products.length) return null;

  return (
    <section className="mb-8">
      <div className="section-title">
        <Link href={`/categories/${categorySlug}`} className="text-deal-primary hover:underline">
          {title} →
        </Link>
      </div>
      <div className="category-row">
        {products.map((p) => (
          <a key={p.id} href={`/product/${p.id}`} className="min-w-[220px] max-w-[220px] snap-start">
            <div className="amazon-card flex flex-col">
              <div className="relative aspect-square bg-gray-50 p-3">
                <img src={p.imageUrls[0]} alt={p.title} loading="lazy" className="max-h-full max-w-full object-contain" />
                {p.discountPercent > 0 && (
                  <span className="absolute top-1 left-1 amazon-badge text-[10px]">{p.discountPercent}% OFF</span>
                )}
              </div>
              <div className="p-2">
                <h4 className="text-xs font-medium line-clamp-2 text-gray-900 leading-snug">{p.title}</h4>
                {p.price && (
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className="price-current text-sm">₹{p.price.amount.toLocaleString()}</span>
                  </div>
                )}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
