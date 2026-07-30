import { notFound } from "next/navigation";
import { getProductsByCategory, getCategoryBySlug } from "@/lib/data/store";
import { ProductGrid } from "@/components/ProductGrid";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import type { Metadata } from "next";

export async function generateStaticParams() {
  const categories = ["electronics", "mobiles-accessories", "fashion", "mens-wear", "home-kitchen"];
  return categories.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const category = getCategoryBySlug(params.slug);
  if (!category) return {};
  return {
    title: `${category.name} Deals | Fieldnote`,
    description: `Curated deals and discounts in ${category.name}. Updated daily.`,
  };
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = getCategoryBySlug(params.slug);
  if (!category) return notFound();

  const products = getProductsByCategory(params.slug);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Categories", href: "/categories" }, { name: category.name }]} />
      <h1 className="text-2xl font-bold mb-4">{category.name} Deals</h1>
      <ProductGrid products={products} />
    </div>
  );
}
