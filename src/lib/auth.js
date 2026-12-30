// src/lib/auth.js
import { cookies } from "next/headers";
import { COOKIE_NAME, MAX_AGE, createToken, verifyToken } from "@/lib/session";

export async function startSession(user) {
  const token = await createToken(user);
  (await cookies()).set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE_NAME);
}

export async function getSession() {
  return verifyToken((await cookies()).get(COOKIE_NAME)?.value);
}

// Call this at the top of every admin server action
export async function requireAdmin() {
  const session = await getSession();
  if (session?.role !== "admin") throw new Error("Unauthorized");
  return session;
}