import { cookies } from "next/headers";
import { decodeSession, encodeSession } from "@/lib/session-codec";

const SESSION_COOKIE = "simba-session";

export async function getServerSession() {
  const cookieStore = await cookies();
  return decodeSession(cookieStore.get(SESSION_COOKIE)?.value);
}

export function getRequestSession(request) {
  return decodeSession(request.cookies.get(SESSION_COOKIE)?.value);
}

export function setSessionCookie(response, session) {
  response.cookies.set(SESSION_COOKIE, encodeSession(session), {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/",
    maxAge: 60 * 60 * 8,
  });
}

export function clearSessionCookie(response) {
  response.cookies.set(SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/",
    expires: new Date(0),
  });
}
