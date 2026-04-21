import { NextResponse } from "next/server";
import { getDefaultBranchId, getProductById } from "@/lib/products";

export async function GET(request, { params }) {
  const { id } = await params;
  const { searchParams } = new URL(request.url);
  const branchId = searchParams.get("branchId") ?? getDefaultBranchId();
  const product = getProductById(id, branchId);

  if (!product) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  return NextResponse.json({ product });
}
