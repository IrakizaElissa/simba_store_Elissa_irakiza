import { NextResponse } from "next/server";
import { createBuyer } from "@/lib/server/store";
import { setSessionCookie } from "@/lib/server/session";

export async function POST(request) {
  const body = await request.json();

  try {
    const user = createBuyer(body);
    const response = NextResponse.json({ user }, { status: 201 });

    setSessionCookie(response, {
      userId: user.id,
      role: user.role,
      name: user.name,
      email: user.email,
      branchId: null,
    });

    return response;
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
