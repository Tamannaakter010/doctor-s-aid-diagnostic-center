// src/lib/session.js
import { SignJWT, jwtVerify } from "jose";

export const COOKIE_NAME = "session";
export const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function getKey() {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("AUTH_SECRET in .env must be at least 32 characters");
  }
  return new TextEncoder().encode(secret);
}

export function createToken({ id, name, role }) {
  return new SignJWT({ id, name, role })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(getKey());
}

export async function verifyToken(token) {
  if (!token) return null;
  const key = getKey();
  try {
    const { payload } = await jwtVerify(token, key, { algorithms: ["HS256"] });
    return payload;
  } catch {
    return null;
  }
}
// Used by server actions: await requireRole("ADMIN")
export async function requireRole(...roles) {
  const { cookies } = await import("next/headers");
  const session = await verifyToken((await cookies()).get(COOKIE_NAME)?.value);

  const allowed = roles.flat().filter(Boolean).map((r) => String(r).toLowerCase());
  if (allowed.length === 0) allowed.push("admin");

  if (!session || !allowed.includes(session.role)) {
    throw new Error("Unauthorized");
  }
  return { ...session, user: session };
}