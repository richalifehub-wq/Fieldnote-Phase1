import { ProductCard } from "@/components/product/ProductCard";
import productsSample from "@/data/products.sample.json";
import type { Product } from "@/types";

export default function HomePage() {
  const deals = productsSample as Product[];

  return (
    <div className="px-4 py-6 max-w-6xl mx-auto">
      <section aria-labelledby="hot-deals-heading">
        <h1 id="hot-deals-heading" className="text-2xl font-bold mb-4">
          Hot Deals of the Day
        </h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {deals.map((deal) => (
            <ProductCard key={deal.id} product={deal} />
          ))}
        </div>
      </section>
      {/* Lightning Deals, category grids, Under ₹999 section — Phase 2 */}
    </div>
  );
}
