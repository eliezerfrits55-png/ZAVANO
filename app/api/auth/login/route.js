import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { signToken, AUTH_COOKIE, cookieOptions } from "@/lib/auth";
import { verifyPassword } from "@/lib/password";

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email et mot de passe requis." },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await User.findOne({ email: email.toLowerCase() }).select(
      "+password"
    );

    if (!user) {
      return NextResponse.json(
        { error: "Email ou mot de passe incorrect." },
        { status: 401 }
      );
    }

    const valid = await verifyPassword(password, user.password);
    if (!valid) {
      return NextResponse.json(
        { error: "Email ou mot de passe incorrect." },
        { status: 401 }
      );
    }

    const token = await signToken({
      id: user._id.toString(),
      nom: user.nom,
      email: user.email,
      role: user.role,
    });

    const res = NextResponse.json({
      user: {
        id: user._id,
        nom: user.nom,
        email: user.email,
        role: user.role,
        boutique: user.boutique,
        preferences: user.preferences,
      },
      token, // utilisé par l'app mobile (livreur) qui ne peut pas lire le cookie httpOnly
    });
    res.cookies.set(AUTH_COOKIE, token, cookieOptions);
    return res;
  } catch (err) {
    console.error("Erreur /api/auth/login:", err);
    return NextResponse.json(
      { error: "Erreur serveur, veuillez réessayer." },
      { status: 500 }
    );
  }
}
