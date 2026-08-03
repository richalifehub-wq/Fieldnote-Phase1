import Link from "next/link";
import type { Product } from "@/types";

export function ProductRow({ title, products, categorySlug }: { title: string; products: Product[]; categorySlug: string }) {
  if (!products.length) return null;

  return (
    <section className="mb-10">
      <div className="section-title">
        <Link href={`/categories/${categorySlug}`}>{title} →</Link>
      </div>
      <div className="horizontal-scroll">
        {products.map((p) => (
          <a key={p.id} href={`/product/${p.id}`} className="scroll-card">
            <div className="product-card">
              <div className="image-wrap" style={{ padding: "10px" }}>
                <img src={p.imageUrls[0]} alt={p.title} loading="lazy" />
                {p.discountPercent > 0 && (
                  <span className="badge badge-discount">{p.discountPercent}% OFF</span>
                )}
              </div>
              <div className="card-body" style={{ padding: "10px 12px" }}>
                <h4 className="card-title" style={{ fontSize: "0.82rem" }}>{p.title}</h4>
                {p.price && (
                  <div className="card-meta" style={{ marginTop: "6px" }}>
                    <span className="card-price" style={{ fontSize: "0.9rem" }}>₹{p.price.amount.toLocaleString()}</span>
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
