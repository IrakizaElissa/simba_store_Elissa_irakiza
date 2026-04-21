export function encodeSession(session) {
  return Buffer.from(JSON.stringify(session)).toString("base64url");
}

export function decodeSession(value) {
  if (!value) return null;

  try {
    return JSON.parse(Buffer.from(value, "base64url").toString("utf8"));
  } catch {
    return null;
  }
}
