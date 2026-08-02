import { notFound } from "next/navigation";
import { getProductById } from "@/lib/data/store";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { productSchema, breadcrumbSchema } from "@/lib/seo/schema";
import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export async function generateStaticParams() {
  const products = require("@/data/products.json").default || require("@/data/products.json");
  return products.map((p: any) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const product = getProductById(params.id);
  if (!product) return {};
  return {
    title: `${product.title} | Fieldnote`,
    description: product.shortDescription,
    openGraph: {
      title: product.title,
      description: product.shortDescription,
      type: "website",
      url: `${SITE.url}/product/${product.id}`,
      images: product.imageUrls,
    },
    twitter: {
      card: "summary_large_image",
      title: product.title,
      description: product.shortDescription,
    },
    robots: { index: true, follow: true },
  };
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);
  if (!product) return notFound();

  const category = require("@/data/categories.json").find((c: any) => c.slug === product.category);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema(product, SITE.url)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: category?.name || product.category, url: `${SITE.url}/categories/${product.category}` },
          { name: product.title, url: `${SITE.url}/product/${product.id}` },
        ])) }}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: category?.name || product.category, href: `/categories/${product.category}` },
        ]}
      />
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-gray-50 rounded-lg aspect-square flex items-center justify-center p-4">
          <img src={product.imageUrls[0]} alt={product.title} className="max-h-full max-w-full object-contain" />
        </div>
        <div>
          <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
          {product.price && (
            <p className="text-xl font-semibold mb-2">₹{product.price.amount.toLocaleString()}</p>
          )}
          {product.discountPercent > 0 && (
            <span className="inline-block bg-deal-badge text-white text-sm font-bold px-3 py-1 rounded mb-4">
              {product.discountPercent}% OFF
            </span>
          )}
          <p className="text-gray-700 mb-6">{product.shortDescription}</p>
          {product.description && (
            <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
          )}
          <a
            href={product.affiliateLink}
            target="_blank"
            rel="sponsored nofollow noopener"
            className="inline-block bg-deal-accent text-black font-semibold px-6 py-3 rounded hover:brightness-110 transition"
          >
            Buy on Amazon
          </a>
          <p className="mt-3 text-xs text-gray-500">Expires: {new Date(product.expiresAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}</p>
        </div>
      </div>
    </div>
  );
}
