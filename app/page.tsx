import Link from "next/link";
import { getPublishedProducts, getProductsByCategory, readCategories } from "@/lib/data/store";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductRow } from "@/components/ProductRow";
import { Breadcrumbs } from "@/components/Breadcrumbs";

const HERO_DEALS = [
  {
    title: "Today's Hot Deals",
    subtitle: "Up to 78% off on selected items",
    cta: "Shop Now →",
    href: "/categories/electronics",
  },
  {
    title: "Mega Savings on Electronics",
    subtitle: "Headphones, speakers & more",
    cta: "Explore →",
    href: "/categories/electronics",
  },
  {
    title: "Fashion Flashes",
    subtitle: "Up to 62% off on clothing",
    cta: "View Deals →",
    href: "/categories/mens-wear",
  },
];

export default function HomePage() {
  const allProducts = getPublishedProducts();
  const categories = readCategories();

  return (
    <div className="max-w-7xl mx-auto px-4 py-0">
      {/* Hero Banner */}
      <section className="deal-banner rounded-lg px-8 py-10 mb-8 text-white">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Today's Best Deals</h1>
        <p className="text-lg mb-4 opacity-90">Curated Amazon discounts updated daily — electronics, fashion, home & more</p>
        <a href="/categories/electronics" className="inline-block bg-black text-white font-semibold px-6 py-2 rounded hover:bg-gray-800 transition">
          Shop All Deals
        </a>
      </section>

      {/* Category Quick Links */}
      <section className="mb-8">
        <div className="section-title">Shop by Category</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link key={cat.slug} href={`/categories/${cat.slug}`} className="category-card flex flex-col items-center text-center">
              <span className="text-3xl mb-2">{cat.slug === "electronics" ? "⚡" : cat.slug === "mobiles-accessories" ? "📱" : cat.slug === "fashion" ? "👗" : cat.slug === "mens-wear" ? "👔" : "🏠"}</span>
              <span className="text-sm font-medium text-gray-900">{cat.name}</span>
              <span className="text-xs text-gray-500 mt-1">{getProductsByCategory(cat.slug).length} deals</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Today's Deals */}
      <section className="mb-8">
        <div className="section-title">🔥 Today's Hot Deals</div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {allProducts.slice(0, 8).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Category-specific rows */}
      {categories.map((cat) => {
        const catProducts = getProductsByCategory(cat.slug).slice(0, 8);
        if (!catProducts.length) return null;
        return (
          <ProductRow key={cat.slug} title={cat.name} products={catProducts} categorySlug={cat.slug} />
        );
      })}

      {/* All Products */}
      <section className="mb-8">
        <div className="section-title">All Deals</div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {allProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
