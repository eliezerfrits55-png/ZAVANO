import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { signToken, AUTH_COOKIE, cookieOptions } from "@/lib/auth";
import { hashPassword } from "@/lib/password";
import { logEvent } from "@/lib/logger";
import { generateReferralCode } from "@/lib/referral";

export async function POST(request) {
  try {
    const body = await request.json();
    const { nom, email, password, telephone, role, boutique, vehicule } = body;
    const referralCodeInput = typeof body.referralCode === "string"
      ? body.referralCode.trim().toUpperCase()
      : "";

    const normalizedPhone = typeof telephone === "string" ? telephone.replace(/[\s()-]/g, "") : "";

    if (!nom || !email || !password || !normalizedPhone) {
      return NextResponse.json(
        { error: "Nom, email, téléphone et mot de passe sont requis." },
        { status: 400 }
      );
    }

    if (!/^\+?[0-9]{8,15}$/.test(normalizedPhone)) {
      return NextResponse.json({ error: "Le numéro de téléphone est invalide." }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Le mot de passe doit contenir au moins 6 caractères." },
        { status: 400 }
      );
    }

    // On n'autorise pas l'auto-inscription en tant qu'admin
    const safeRole = ["vendeur", "livreur"].includes(role) ? role : "client";

    await connectDB();

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return NextResponse.json(
        { error: "Un compte existe déjà avec cet email." },
        { status: 409 }
      );
    }

    let referringUser = null;
    if (referralCodeInput) {
      if (safeRole !== "client") {
        return NextResponse.json(
          { error: "Le code de parrainage est réservé aux comptes clients." },
          { status: 400 }
        );
      }
      referringUser = await User.findOne({ referralCode: referralCodeInput, role: "client" }).select("_id");
      if (!referringUser) {
        return NextResponse.json(
          { error: "Ce code de parrainage n'existe pas." },
          { status: 400 }
        );
      }
    }

    const hashed = await hashPassword(password);
    let newReferralCode = generateReferralCode();
    while (await User.exists({ referralCode: newReferralCode })) {
      newReferralCode = generateReferralCode();
    }

    const user = await User.create({
      nom,
      email: email.toLowerCase(),
      password: hashed,
      telephone: normalizedPhone,
      role: safeRole,
      referralCode: newReferralCode,
      referredBy: referringUser?._id || null,
      boutique: safeRole === "vendeur" ? boutique : undefined,
      vehicule: safeRole === "livreur" ? vehicule || "moto" : undefined,
    });

    const token = await signToken({
      id: user._id.toString(),
      nom: user.nom,
      email: user.email,
      role: user.role,
    });

    await logEvent("user_registered", `Nouvel utilisateur inscrit : ${user.email} (${user.role})`, { userId: user._id });

    const res = NextResponse.json({
      user: {
        id: user._id,
        nom: user.nom,
        email: user.email,
        role: user.role,
        boutique: user.boutique,
        preferences: user.preferences,
        referralCode: user.referralCode,
      },
      token, // utilisé par l'app mobile (livreur) qui ne peut pas lire le cookie httpOnly
    });
    res.cookies.set(AUTH_COOKIE, token, cookieOptions);
    return res;
  } catch (err) {
    console.error("Erreur /api/auth/register:", err);
    return NextResponse.json(
      { error: "Erreur serveur, veuillez réessayer." },
      { status: 500 }
    );
  }
}
