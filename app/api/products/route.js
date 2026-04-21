import { NextResponse } from "next/server";
import { filterProducts, getDefaultBranchId } from "@/lib/products";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const branchId = searchParams.get("branchId") ?? getDefaultBranchId();

  const products = filterProducts({
    query: searchParams.get("query") ?? "",
    category: searchParams.get("category") ?? "all",
    sort: searchParams.get("sort") ?? "featured",
    maxPrice: Number(searchParams.get("maxPrice") ?? 250000),
    minRating: Number(searchParams.get("rating") ?? 0),
    branchId,
  });

  return NextResponse.json({ branchId, products });
}
