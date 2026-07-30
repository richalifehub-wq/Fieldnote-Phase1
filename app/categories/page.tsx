import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Categories | Fieldnote",
};

export default function CategoriesPage() {
  const categories = [
    { slug: "electronics", name: "Electronics" },
    { slug: "mobiles-accessories", name: "Mobiles & Accessories" },
    { slug: "fashion", name: "Fashion" },
    { slug: "mens-wear", name: "Men's Wear" },
    { slug: "home-kitchen", name: "Home & Kitchen" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Categories" }]} />
      <h1 className="text-2xl font-bold mb-6">All Categories</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {categories.map((c) => (
          <a key={c.slug} href={`/categories/${c.slug}`} className="border rounded-lg p-6 hover:shadow-md transition block">
            <h2 className="text-lg font-semibold">{c.name}</h2>
            <p className="text-sm text-gray-500 mt-1">Browse deals</p>
          </a>
        ))}
      </div>
    </div>
  );
}
