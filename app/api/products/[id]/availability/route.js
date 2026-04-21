import { NextResponse } from "next/server";
import { getAvailabilitySummary, getDefaultBranchId } from "@/lib/products";

export async function GET(request, { params }) {
  const { id } = await params;
  const { searchParams } = new URL(request.url);
  const branchId = searchParams.get("branchId") ?? getDefaultBranchId();

  return NextResponse.json(getAvailabilitySummary(id, branchId));
}
