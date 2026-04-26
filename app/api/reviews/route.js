import { NextResponse } from "next/server";
import { getRequestSession } from "@/lib/server/session";
import { createReview, getReviews } from "@/lib/server/store";

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  try {
    const reviews = getReviews({
      productId: searchParams.get("productId"),
      branchId: searchParams.get("branchId"),
    });

    return NextResponse.json({ reviews });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function POST(request) {
  const session = getRequestSession(request);

  if (!session) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  if (session.role !== "buyer") {
    return NextResponse.json({ error: "Only buyers can submit reviews." }, { status: 403 });
  }

  try {
    const body = await request.json();

    const review = createReview({
      userId: session.userId,
      orderId: body.orderId,
      productId: body.productId,
      branchId: body.branchId,
      rating: body.rating,
      comment: body.comment,
    });

    return NextResponse.json({ review }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
