import { NextResponse } from "next/server";
import { verifyToken, AUTH_COOKIE } from "@/lib/auth";

// Rôle minimum requis par préfixe de route
const RULES = [
  { prefix: "/admin", roles: ["admin"] },
  { prefix: "/vendeur", roles: ["vendeur", "admin"] },
  { prefix: "/compte", roles: ["client", "vendeur", "admin"] },
];

export async function proxy(request) {
  const { pathname } = request.nextUrl;
  const rule = RULES.find((r) => pathname.startsWith(r.prefix));
  if (!rule) return NextResponse.next();

  const token = request.cookies.get(AUTH_COOKIE)?.value;
  const payload = token ? await verifyToken(token) : null;

  if (!payload) {
    const loginUrl = new URL("/connexion", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (!rule.roles.includes(payload.role)) {
    // Connecté, mais pas le bon rôle -> retour à l'accueil
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/vendeur/:path*", "/compte/:path*"],
};
