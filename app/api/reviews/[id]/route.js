import { NextResponse } from "next/server";
import { getRequestSession } from "@/lib/server/session";
import { deleteReview } from "@/lib/server/store";

export async function DELETE(request, { params }) {
  const session = getRequestSession(request);

  if (!session) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  if (session.role !== "owner" && session.role !== "admin") {
    return NextResponse.json({ error: "Only owner/admin can moderate reviews." }, { status: 403 });
  }

  const { id } = await params;
  const deleted = deleteReview(id);

  if (!deleted) {
    return NextResponse.json({ error: "Review not found." }, { status: 404 });
  }

  return NextResponse.json({ review: deleted });
}
