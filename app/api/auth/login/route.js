import { NextResponse } from "next/server";
import { getUserByEmail, sanitizeUser } from "@/lib/server/store";
import { hashPassword } from "@/lib/server/security";
import { setSessionCookie } from "@/lib/server/session";

export async function POST(request) {
  const body = await request.json();
  const user = getUserByEmail(body.email);

  if (!user || user.password !== hashPassword(body.password)) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  const safeUser = sanitizeUser(user);
  const response = NextResponse.json({ user: safeUser });

  setSessionCookie(response, {
    userId: safeUser.id,
    role: safeUser.role,
    name: safeUser.name,
    email: safeUser.email,
    branchId: safeUser.branch?.id ?? null,
  });

  return response;
}
