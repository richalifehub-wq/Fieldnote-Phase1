import { NextResponse } from "next/server";
import { readProducts } from "@/lib/data/store";
import type { Product } from "@/types";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").toLowerCase().trim();
  const products = readProducts();
  const filtered = q
    ? products.filter((p) => {
        const haystack = `${p.title} ${p.shortDescription} ${p.category} ${p.subCategory || ""}`.toLowerCase();
        return haystack.includes(q);
      })
    : products;
  return NextResponse.json({ query: q, results: filtered });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { id, status } = body as { id: string; status: Product["status"] };
  const products = readProducts();
  const updated = products.map((p) => (p.id === id ? { ...p, status } : p));
  return NextResponse.json({ success: true, products: updated });
}
