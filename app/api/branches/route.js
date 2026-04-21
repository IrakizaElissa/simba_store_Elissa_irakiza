import { NextResponse } from "next/server";
import { getPublicBranches } from "@/lib/products";

export async function GET() {
  return NextResponse.json({ branches: getPublicBranches() });
}
