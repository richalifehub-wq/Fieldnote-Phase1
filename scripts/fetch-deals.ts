import { fetchDealsForCategory, mapPaapiItemToProduct } from "@/lib/paapi/client";
import { runCurationPipeline } from "@/lib/data/deals-service";
import { readProducts, writeProducts, readCategories } from "@/lib/data/store";
import categories from "@/data/categories.json";
import type { Product, Category } from "@/types";

export type { Category };

async function main() {
  console.log(`Fieldnote deal-fetch run started: ${new Date().toISOString()}`);

  const cats = categories as Category[];
  const eligible = cats.filter((c) => c.slug !== "under-999");

  const collected: Product[] = [];

  for (const cat of eligible) {
    try {
      const items = await fetchDealsForCategory(cat.slug);
      console.log(`Category ${cat.slug}: fetched ${items.length}`);
      for (const item of items) {
        collected.push(mapPaapiItemToProduct(item, cat.slug));
      }
    } catch (error) {
      console.error(`Failed fetch for category ${cat.slug}:`, error);
    }
  }

  const curated = runCurationPipeline(collected);
  console.log(`Total curated deals: ${curated.length}`);

  const existing = readProducts();
  const merged = [...existing, ...curated];
  const deduped = runCurationPipeline(merged);

  writeProducts(deduped);
  console.log(`Written ${deduped.length} products to data/products.json`);
}

main().catch((err) => {
  console.error("fetch-deals failed:", err);
  process.exit(1);
});
