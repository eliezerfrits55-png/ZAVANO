import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { getCurrentUser } from "@/lib/getUser";
import { signToken, AUTH_COOKIE, cookieOptions } from "@/lib/auth";
import { hashPassword, verifyPassword } from "@/lib/password";

export async function GET() {
  const payload = await getCurrentUser();
  if (!payload) {
    return NextResponse.json({ user: null }, { status: 200 });
  }

  try {
    await connectDB();
    const user = await User.findById(payload.id);
    if (!user) return NextResponse.json({ user: null }, { status: 200 });

    return NextResponse.json({
      user: {
        id: user._id,
        nom: user.nom,
        email: user.email,
        telephone: user.telephone || "",
        preferences: user.preferences,
        role: user.role,
        boutique: user.boutique,
        vehicule: user.vehicule,
      },
    });
  } catch (err) {
    console.error("Erreur /api/auth/me:", err);
    return NextResponse.json({ user: null }, { status: 200 });
  }
}

export async function PUT(request) {
  const payload = await getCurrentUser();
  if (!payload) {
    return NextResponse.json({ error: "Vous devez être connecté." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const nom = typeof body.nom === "string" ? body.nom.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const telephone = typeof body.telephone === "string" ? body.telephone.trim() : "";
    const currentPassword = typeof body.currentPassword === "string" ? body.currentPassword : "";
    const newPassword = typeof body.newPassword === "string" ? body.newPassword : "";
    const preferences = body.preferences;

    if (!nom || nom.length > 100) {
      return NextResponse.json({ error: "Le nom est requis et doit contenir 100 caractères maximum." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
      return NextResponse.json({ error: "Veuillez saisir une adresse e-mail valide." }, { status: 400 });
    }
    if (telephone.length > 30) {
      return NextResponse.json({ error: "Le numéro de téléphone est trop long." }, { status: 400 });
    }
    if (preferences !== undefined) {
      const preferenceKeys = ["orderEmails", "orderSms", "offerEmails"];
      if (!preferences || typeof preferences !== "object" || Array.isArray(preferences) ||
          preferenceKeys.some((key) => typeof preferences[key] !== "boolean")) {
        return NextResponse.json({ error: "Les préférences de communication sont invalides." }, { status: 400 });
      }
    }
    if ((currentPassword && !newPassword) || (!currentPassword && newPassword)) {
      return NextResponse.json({ error: "Saisissez le mot de passe actuel et le nouveau mot de passe." }, { status: 400 });
    }
    if (newPassword && newPassword.length < 6) {
      return NextResponse.json({ error: "Le nouveau mot de passe doit contenir au moins 6 caractères." }, { status: 400 });
    }

    await connectDB();
    const user = await User.findById(payload.id).select("+password");
    if (!user) {
      return NextResponse.json({ error: "Compte introuvable." }, { status: 404 });
    }

    if (newPassword && !(await verifyPassword(currentPassword, user.password))) {
      return NextResponse.json({ error: "Le mot de passe actuel est incorrect." }, { status: 400 });
    }

    user.nom = nom;
    user.email = email;
    user.telephone = telephone;
    if (preferences !== undefined) user.preferences = preferences;
    if (newPassword) user.password = await hashPassword(newPassword);
    await user.save();

    const token = await signToken({
      id: user._id.toString(),
      nom: user.nom,
      email: user.email,
      role: user.role,
    });
    const response = NextResponse.json({
      user: {
        id: user._id,
        nom: user.nom,
        email: user.email,
        telephone: user.telephone || "",
        preferences: user.preferences,
        role: user.role,
        boutique: user.boutique,
        vehicule: user.vehicule,
      },
      token,
    });
    response.cookies.set(AUTH_COOKIE, token, cookieOptions);
    return response;
  } catch (err) {
    if (err.code === 11000) {
      return NextResponse.json({ error: "Un compte existe déjà avec cet e-mail." }, { status: 409 });
    }
    console.error("Erreur PUT /api/auth/me:", err);
    return NextResponse.json({ error: "Erreur serveur, veuillez réessayer." }, { status: 500 });
  }
}
