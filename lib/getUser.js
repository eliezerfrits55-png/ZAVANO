import { cookies, headers } from "next/headers";
import { verifyToken, AUTH_COOKIE } from "@/lib/auth";

// Retourne le payload du token { id, nom, email, role } ou null.
// Accepte soit le cookie httpOnly (web), soit un header Authorization: Bearer <token>
// (app mobile React Native, qui ne peut pas lire un cookie httpOnly).
export async function getCurrentUser() {
  const requestHeaders = await headers();
  const requestCookies = await cookies();
  const authHeader = requestHeaders.get("authorization");
  const bearerToken = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;
  const token = bearerToken || requestCookies.get(AUTH_COOKIE)?.value;
  if (!token) return null;
  return verifyToken(token);
}
