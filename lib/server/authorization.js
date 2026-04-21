import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/server/session";

export async function requireAuthenticatedUser() {
  const session = await getServerSession();

  if (!session) {
    redirect("/login?redirect=/checkout");
  }

  return session;
}

export async function requireRole(allowedRoles) {
  const session = await getServerSession();

  if (!session) {
    redirect("/login");
  }

  if (!allowedRoles.includes(session.role)) {
    redirect("/");
  }

  return session;
}
