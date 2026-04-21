import { NextResponse } from "next/server";
import { getRequestSession, setSessionCookie } from "@/lib/server/session";
import { assignUserBranch, sanitizeUser, getUserById } from "@/lib/server/store";

export async function PATCH(request, { params }) {
  const session = getRequestSession(request);

  if (!session || !["owner", "admin"].includes(session.role)) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  const { id } = await params;
  const body = await request.json();

  try {
    const user = assignUserBranch({ userId: id, branchId: body.branchId });
    const response = NextResponse.json({ user });

    if (session.userId === id) {
      setSessionCookie(response, {
        ...session,
        branchId: user.branch?.id ?? null,
      });
    }

    return response;
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
