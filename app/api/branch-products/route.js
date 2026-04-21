import { NextResponse } from "next/server";
import { getRequestSession } from "@/lib/server/session";
import { updateBranchInventory } from "@/lib/server/store";

export async function PATCH(request) {
  const session = getRequestSession(request);

  if (!session) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const body = await request.json();
  const canManage =
    session.role === "owner" ||
    session.role === "admin" ||
    (session.role === "representative" && session.branchId === body.branchId);

  if (!canManage) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  const record = updateBranchInventory({
    branchId: body.branchId,
    productId: body.productId,
    stockQuantity: body.stockQuantity,
  });

  return NextResponse.json({ branchProduct: record });
}
