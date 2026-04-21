import { NextResponse } from "next/server";
import { getRequestSession } from "@/lib/server/session";
import { getUserById, sanitizeUser } from "@/lib/server/store";

export async function GET(request) {
  const session = getRequestSession(request);
  const user = session ? sanitizeUser(getUserById(session.userId)) : null;
  return NextResponse.json({ user });
}
