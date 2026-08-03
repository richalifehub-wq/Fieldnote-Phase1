import { notFound } from "next/navigation";
import { getProductsByCategory, getCategoryBySlug, readCategories } from "@/lib/data/store";
import { ProductCard } from "@/components/product/ProductCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import type { Metadata } from "next";

export async function generateStaticParams() {
  const cats = readCategories();
  return cats.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const cat = getCategoryBySlug(params.slug);
  if (!cat) return {};
  return {
    title: `${cat.name} Deals | Fieldnote`,
    description: `Curated deals and discounts in ${cat.name}. Updated daily.`,
  };
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = getCategoryBySlug(params.slug);
  if (!category) return notFound();
  const products = getProductsByCategory(params.slug);

  return (
    <div className="page-container">
      <Breadcrumbs items={[
        { name: "Home", href: "/" },
        { name: "Categories", href: "/categories" },
        { name: category.name },
      ]} />
      <h1 className="text-2xl font-bold mt-4 mb-2">{category.name} Deals</h1>
      <p className="text-gray-500 mb-6">{products.length} discounted deals found</p>
      {products.length > 0 ? (
        <div className="product-grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="py-12 text-center text-gray-500">No deals in this category right now. Check back soon!</div>
      )}
    </div>
  );
}
