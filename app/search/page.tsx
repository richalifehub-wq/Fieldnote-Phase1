import { searchProducts } from "@/lib/data/store";
import { ProductGrid } from "@/components/ProductGrid";

export default function SearchPage({ searchParams }: { searchParams: { q: string } }) {
  const query = searchParams.q || "";
  const results = searchProducts(query);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-2">Search Results</h1>
      <p className="text-gray-600 mb-4">
        {query ? (
          <>Showing results for &quot;{query}&quot; ({results.length})</>
        ) : (
          <>Enter a search term to find deals.</>
        )}
      </p>
      <ProductGrid products={results} />
    </div>
  );
}
