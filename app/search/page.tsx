import { searchProducts } from "@/lib/data/store";
import { ProductCard } from "@/components/product/ProductCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = {
  title: "Search Deals | Fieldnote",
  robots: { index: false, follow: true },
};

export default function SearchPage({ searchParams }: { searchParams: { q: string } }) {
  const query = searchParams.q || "";
  const results = searchProducts(query);

  return (
    <div className="page-container">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Search" }]} />
      <h1 className="text-2xl font-bold mt-4 mb-2">Search Results</h1>
      <p className="text-gray-500 mb-6">
        {query ? `Showing results for "${query}" (${results.length})` : "Enter a search term to find deals."}
      </p>
      {results.length > 0 ? (
        <div className="product-grid">
          {results.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : query ? (
        <div className="py-12 text-center text-gray-500">No deals found for "{query}". Try a different search term.</div>
      ) : null}
    </div>
  );
}
