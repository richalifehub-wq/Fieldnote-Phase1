import { SITE } from "@/lib/site";
import { readProducts, readCategories } from "@/lib/data/store";

export default function sitemap() {
  const products = readProducts();
  const categories = readCategories();
  const base = SITE.url.replace(/\/$/, "");

  const categoryUrls = categories.map((c) => ({
    url: `${base}/categories/${c.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "daily" as const,
    priority: 0.8,
  }));

  const productUrls = products.map((p) => ({
    url: `${base}/product/${p.id}`,
    lastModified: p.fetchedAt,
    changeFrequency: "daily" as const,
    priority: 0.7,
  }));

  const blogUrls = [
    { url: `${base}/blog`, lastModified: "2026-07-28", changeFrequency: "weekly" as const, priority: 0.6 },
    { url: `${base}/blog/spot-best-amazon-deals-2026`, lastModified: "2026-07-28", changeFrequency: "weekly" as const, priority: 0.6 },
    { url: `${base}/blog/top-smartphone-accessories`, lastModified: "2026-07-25", changeFrequency: "weekly" as const, priority: 0.6 },
    { url: `${base}/blog/amazon-associate-beginner-tips`, lastModified: "2026-07-20", changeFrequency: "weekly" as const, priority: 0.6 },
  ];

  return [
    { url: base, lastModified: new Date().toISOString(), changeFrequency: "daily" as const, priority: 1 },
    { url: `${base}/search`, lastModified: new Date().toISOString(), changeFrequency: "daily" as const, priority: 0.9 },
    ...categoryUrls,
    ...productUrls,
    ...blogUrls,
  ];
}
