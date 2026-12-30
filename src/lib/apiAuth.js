import { cookies } from "next/headers";
import { COOKIE_NAME, verifyToken } from "@/lib/session";

export async function getSession() {
  const store = await cookies();
  return verifyToken(store.get(COOKIE_NAME)?.value);
}