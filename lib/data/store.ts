import fs from "fs";
import path from "path";
import type { Product, Category } from "@/types";

const DATA_DIR = path.join(process.cwd(), "data");

export function readProducts(): Product[] {
  const file = path.join(DATA_DIR, "products.json");
  if (!fs.existsSync(file)) return [];
  const raw = fs.readFileSync(file, "utf-8");
  return JSON.parse(raw) as Product[];
}

export function writeProducts(products: Product[]): void {
  const file = path.join(DATA_DIR, "products.json");
  fs.writeFileSync(file, JSON.stringify(products, null, 2), "utf-8");
}

export function readCategories(): Category[] {
  const file = path.join(DATA_DIR, "categories.json");
  if (!fs.existsSync(file)) return [];
  const raw = fs.readFileSync(file, "utf-8");
  return JSON.parse(raw) as Category[];
}

export function getPublishedProducts(): Product[] {
  return readProducts().filter((p) => p.status === "published" && p.discountPercent > 0);
}

export function getProductById(id: string): Product | undefined {
  return readProducts().find((p) => p.id === id);
}

export function getProductsByCategory(slug: string): Product[] {
  return getPublishedProducts().filter((p) => p.category === slug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return readCategories().find((c) => c.slug === slug);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return getPublishedProducts().filter((p) => {
    const haystack = `${p.title} ${p.shortDescription} ${p.category} ${p.subCategory || ""}`.toLowerCase();
    return haystack.includes(q);
  });
}

export function getTodayDeals(limit = 8): Product[] {
  return getPublishedProducts()
    .sort((a, b) => b.discountPercent - a.discountPercent)
    .slice(0, limit);
}
