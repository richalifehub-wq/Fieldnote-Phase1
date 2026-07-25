// Core deal curation logic — filtering, de-duplication, and expiry handling.
// SRS reference: Section 10 (Automation Workflow).

import type { Product } from "@/types";

const MIN_DISCOUNT_PERCENT = 20;

/** Keep only genuinely discounted, still-active items. */
export function filterActiveDiscountedDeals(items: Product[]): Product[] {
  const now = Date.now();
  return items.filter(
    (item) =>
      item.discountPercent >= MIN_DISCOUNT_PERCENT && new Date(item.expiresAt).getTime() > now
  );
}

/** De-duplicate by Amazon ASIN (sourceId), keeping the most recently fetched entry. */
export function deduplicateBySourceId(items: Product[]): Product[] {
  const bySource = new Map<string, Product>();
  for (const item of items) {
    const existing = bySource.get(item.sourceId);
    if (!existing || new Date(item.fetchedAt) > new Date(existing.fetchedAt)) {
      bySource.set(item.sourceId, item);
    }
  }
  return Array.from(bySource.values());
}

/** Marks any published product whose expiry has passed as expired. */
export function expirePastDeals(items: Product[]): Product[] {
  const now = Date.now();
  return items.map((item) =>
    item.status === "published" && new Date(item.expiresAt).getTime() <= now
      ? { ...item, status: "expired" as const }
      : item
  );
}

/** Full pipeline: dedup -> filter -> expire. Run on every automation cycle. */
export function runCurationPipeline(rawItems: Product[]): Product[] {
  const deduped = deduplicateBySourceId(rawItems);
  const active = filterActiveDiscountedDeals(deduped);
  return expirePastDeals(active);
}
