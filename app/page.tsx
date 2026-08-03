import { Hero } from "@/components/Hero";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductRow } from "@/components/ProductRow";
import { getPublishedProducts, getProductsByCategory, readCategories, getTodayDeals } from "@/lib/data/store";
import Link from "next/link";

const CATEGORY_ICONS: Record<string, string> = {
  electronics: "⚡",
  "mobiles-accessories": "📱",
  fashion: "👗",
  "mens-wear": "👔",
  "womens-wear": "👩",
  "home-kitchen": "🏠",
  "under-999": "💰",
  "under-499": "🏷️",
};

export default function HomePage() {
  const deals = getPublishedProducts();
  const todayDeals = getTodayDeals(8);
  const categories = readCategories();

  return (
    <div className="page-container">
      <Hero />

      <section className="mt-12 mb-10">
        <div className="section-title">Shop by Category</div>
        <div className="category-grid">
          {categories.map((cat) => (
            <Link key={cat.slug} href={`/categories/${cat.slug}`} className="category-card">
              <span className="category-icon">{CATEGORY_ICONS[cat.slug] || "🛍️"}</span>
              <span className="category-name">{cat.name}</span>
              <span className="category-count">{getProductsByCategory(cat.slug).length} deals</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <div className="section-title">
          🔥 Today's Hottest Deals
          <Link href="/search">View All →</Link>
        </div>
        <div className="product-grid">
          {todayDeals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {categories.map((cat) => {
        const catProducts = getProductsByCategory(cat.slug).slice(0, 8);
        if (!catProducts.length) return null;
        return (
          <ProductRow key={cat.slug} title={cat.name} products={catProducts} categorySlug={cat.slug} />
        );
      })}

      <section className="mb-10">
        <div className="section-title">
          All Deals
          <Link href="/search">View All →</Link>
        </div>
        <div className="product-grid">
          {deals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
