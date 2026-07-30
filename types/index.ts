// Fieldnote — Core Data Models
// SRS reference: Section 8 (Data Models)

export type DealStatus = "pending_review" | "published" | "expired" | "rejected";

export interface Price {
    amount: number;
    currency: string;
}

export interface Product {
  id: string;
  title: string;
  imageUrls: [string] | [string, string];
  affiliateLink: string;
  discountPercent: number;
  category: string;
  subCategory?: string;
  shortDescription: string;
  description?: string;
  price?: Price;
  expiresAt: string;
  status: DealStatus;
  fetchedAt: string;
  sourceId: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  parentId?: string | null;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  body: string; // MDX
  relatedProductIds: string[];
  publishedAt: string | null; // null = scheduled/draft
  seoMeta: {
    metaTitle: string;
    metaDescription: string;
  };
}

export interface ClickEvent {
  id: string;
  productId: string;
  timestamp: string;
  source: "card" | "detail_page" | "blog";
  userAgentHash: string;
}

export interface AppUser {
  id: string;
  email: string;
  wishlist: string[]; // Product ids
  alertPreferences: {
    priceDropAlerts: boolean;
    newsletter: boolean;
  };
}
