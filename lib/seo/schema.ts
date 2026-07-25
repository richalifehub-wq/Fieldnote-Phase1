// JSON-LD schema builders. SRS reference: Section 6 (SEO Requirements).
import type { Product } from "@/types";

export function productSchema(product: Product, siteUrl: string) {
  return {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: product.title,
    image: product.imageUrls,
    description: product.shortDescription,
    offers: {
      "@type": "Offer",
      url: `${siteUrl}/product/${product.id}`,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      // No price is published per Amazon compliance rule — discount badge only.
    },
  };
}

export function itemListSchema(products: Product[], siteUrl: string) {
  return {
    "@context": "https://schema.org/",
    "@type": "ItemList",
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${siteUrl}/product/${p.id}`,
    })),
  };
}

export function breadcrumbSchema(crumbs: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org/",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.url,
    })),
  };
}
