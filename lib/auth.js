import { SignJWT, jwtVerify } from "jose";

// Ce fichier est importé par middleware.js (Edge Runtime) : il ne doit
// contenir AUCUNE dépendance Node-only (bcryptjs, etc.) — voir lib/password.js
// pour le hashing des mots de passe, utilisé uniquement dans les API routes.

const JWT_SECRET =
  process.env.JWT_SECRET ||
  (process.env.NODE_ENV === "production" ? null : "dev-secret-change-me");
if (!JWT_SECRET) {
  throw new Error("JWT_SECRET est requis en production.");
}
const secretKey = new TextEncoder().encode(JWT_SECRET);
const COOKIE_NAME = "zavano_token";
const EXPIRES_IN = "7d";

// payload attendu: { id, nom, email, role }
export async function signToken(payload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(EXPIRES_IN)
    .sign(secretKey);
}

export async function signSocketToken(payload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("5m")
    .sign(secretKey);
}

export async function verifyToken(token) {
  try {
    const { payload } = await jwtVerify(token, secretKey);
    return payload;
  } catch {
    return null;
  }
}

export const AUTH_COOKIE = COOKIE_NAME;

export const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
  maxAge: 60 * 60 * 24 * 7, // 7 jours
};
