// Server-only Amazon Product Advertising API client.
// This file must never be imported from a client component.
// SRS reference: Section 2 (Automation), Section 7 (Compliance) — no scraping, PA-API only.

import "server-only";
import type { Product } from "@/types";

interface RawPaapiItem {
  ASIN: string;
  ItemInfo: { Title: { DisplayValue: string } };
  Images: { Primary: { Large: { URL: string } }; Variants?: { Large: { URL: string } }[] };
  Offers: {
    Listings: {
      Price: { Amount: number; Savings?: { Percentage: number } };
    }[];
  };
  DetailPageURL: string;
}

/**
 * Calls the PA-API SearchItems/GetItems operation for a given category.
 * Credentials come from environment variables — never hardcoded.
 * Replace the fetch body with the official PA-API SDK or a signed request
 * per Amazon's Product Advertising API 5.0 documentation.
 */
export async function fetchDealsForCategory(categorySlug: string): Promise<RawPaapiItem[]> {
  const accessKey = process.env.PAAPI_ACCESS_KEY;
  const secretKey = process.env.PAAPI_SECRET_KEY;
  const partnerTag = process.env.PAAPI_PARTNER_TAG;

  if (!accessKey || !secretKey || !partnerTag) {
    throw new Error(
      "Missing PA-API credentials. Set PAAPI_ACCESS_KEY, PAAPI_SECRET_KEY, PAAPI_PARTNER_TAG in .env"
    );
  }

  // TODO (Phase 4): implement signed request using the official
  // 'paapi5-nodejs-sdk' or AWS SigV4 signing, then call SearchItems
  // filtered by category + Availability=Available + discount threshold.
  throw new Error("fetchDealsForCategory: PA-API integration not yet implemented (Phase 4).");
}

/** Maps a raw PA-API item into our internal Product model. */
export function mapPaapiItemToProduct(item: RawPaapiItem, categorySlug: string): Product {
  const discount = item.Offers.Listings[0]?.Price.Savings?.Percentage ?? 0;
  const images = [item.Images.Primary.Large.URL, item.Images.Variants?.[0]?.Large.URL].filter(
    Boolean
  ) as string[];

  return {
    id: `prod_${item.ASIN}`,
    title: item.ItemInfo.Title.DisplayValue,
    imageUrls: (images.length > 1 ? [images[0], images[1]] : [images[0]]) as
      | [string]
      | [string, string],
    affiliateLink: item.DetailPageURL,
    discountPercent: discount,
    category: categorySlug,
    shortDescription: "",
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    status: "pending_review",
    fetchedAt: new Date().toISOString(),
    sourceId: item.ASIN,
  };
}
