import { getPublishedProducts, getCategoryBySlug } from "@/lib/data/store";
import { ProductGrid } from "@/components/ProductGrid";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export default function HomePage() {
  const deals = getPublishedProducts();

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <section aria-labelledby="hot-deals-heading">
        <h1 id="hot-deals-heading" className="text-2xl font-bold mb-4">
          Hot Deals of the Day
        </h1>
        <ProductGrid products={deals} />
      </section>
    </div>
  );
}
