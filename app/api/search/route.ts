import { NextResponse } from "next/server";
import { searchProducts } from "@/lib/data/store";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") || "";
  const results = searchProducts(q);
  return NextResponse.json({ query: q, results });
}
