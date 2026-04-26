import { NextResponse } from "next/server";
import { getRequestSession } from "@/lib/server/session";
import { createOrder, getOrderById, getOrdersForSession, updateOrderStatus } from "@/lib/server/store";

export async function GET(request) {
  const session = getRequestSession(request);

  if (!session) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  return NextResponse.json({ orders: getOrdersForSession(session) });
}

export async function POST(request) {
  const session = getRequestSession(request);

  if (!session) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  if (session.role !== "buyer") {
    return NextResponse.json({ error: "Only buyers can place orders." }, { status: 403 });
  }

  try {
    const body = await request.json();
    const order = createOrder({
      userId: session.userId,
      branchId: body.branchId,
      items: body.items,
      paymentType: body.paymentType,
    });

    return NextResponse.json({ order }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function PATCH(request) {
  const session = getRequestSession(request);

  if (!session) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  if (!["owner", "admin", "representative"].includes(session.role)) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  try {
    const body = await request.json();
    const order = getOrderById(body.orderId);

    if (!order) {
      return NextResponse.json({ error: "Order not found." }, { status: 404 });
    }

    if (session.role === "representative" && order.branch?.id !== session.branchId) {
      return NextResponse.json({ error: "Forbidden." }, { status: 403 });
    }

    const updatedOrder = updateOrderStatus({
      orderId: body.orderId,
      status: body.status,
    });

    return NextResponse.json({ order: updatedOrder });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
