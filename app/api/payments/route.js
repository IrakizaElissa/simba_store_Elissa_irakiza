import { NextResponse } from "next/server";
import { getRequestSession } from "@/lib/server/session";
import { getOrderById, recordPayment } from "@/lib/server/store";

export async function POST(request) {
  const session = getRequestSession(request);

  if (!session) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const order = getOrderById(body.orderId);

    if (!order) {
      return NextResponse.json({ error: "Order not found." }, { status: 404 });
    }

    const canManage =
      session.role === "owner" ||
      session.role === "admin" ||
      (session.role === "representative" && session.branchId === order.branch.id) ||
      (session.role === "buyer" && session.userId === order.user.id);

    if (!canManage) {
      return NextResponse.json({ error: "Forbidden." }, { status: 403 });
    }

    const payment = recordPayment({
      orderId: body.orderId,
      amountPaid: body.amountPaid,
      paymentType: body.paymentType ?? "full",
    });

    return NextResponse.json({ payment, order: getOrderById(body.orderId) });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
