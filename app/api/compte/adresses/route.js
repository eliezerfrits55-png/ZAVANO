import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/getUser";
import User from "@/models/User";

function unauthorized() {
  return NextResponse.json({ error: "Vous devez être connecté." }, { status: 401 });
}

function validateAddress(body) {
  const type = typeof body?.type === "string" ? body.type.trim() : "";
  const adresse = typeof body?.adresse === "string" ? body.adresse.trim() : "";
  const telephone = typeof body?.telephone === "string" ? body.telephone.trim() : "";
  if (!type || type.length > 50) return { error: "Le type d'adresse est requis." };
  if (!adresse || adresse.length > 300) return { error: "L'adresse est requise et doit contenir 300 caractères maximum." };
  if (!telephone || telephone.length > 30) return { error: "Le numéro de téléphone est requis." };
  return { type, adresse, telephone, principale: Boolean(body.principale) };
}

async function getAuthenticatedUser() {
  const payload = await getCurrentUser();
  if (!payload) return null;
  await connectDB();
  return User.findById(payload.id);
}

export async function GET() {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return unauthorized();
    return NextResponse.json({ adresses: user.adresses || [] });
  } catch (error) {
    console.error("Erreur GET /api/compte/adresses:", error);
    return NextResponse.json({ error: "Impossible de charger vos adresses." }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return unauthorized();
    const data = validateAddress(await request.json());
    if (data.error) return NextResponse.json({ error: data.error }, { status: 400 });
    if (!user.adresses) user.adresses = [];
    if (data.principale || user.adresses.length === 0) {
      user.adresses.forEach((address) => { address.principale = false; });
      data.principale = true;
    }
    user.adresses.push(data);
    await user.save();
    return NextResponse.json({ adresse: user.adresses[user.adresses.length - 1], adresses: user.adresses }, { status: 201 });
  } catch (error) {
    console.error("Erreur POST /api/compte/adresses:", error);
    return NextResponse.json({ error: "Impossible d'enregistrer cette adresse." }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return unauthorized();
    const body = await request.json();
    const address = user.adresses?.id(body.id);
    if (!address) return NextResponse.json({ error: "Adresse introuvable." }, { status: 404 });
    const data = validateAddress(body);
    if (data.error) return NextResponse.json({ error: data.error }, { status: 400 });
    Object.assign(address, data);
    if (data.principale) user.adresses.forEach((item) => { if (item.id !== address.id) item.principale = false; });
    await user.save();
    return NextResponse.json({ adresse: address, adresses: user.adresses });
  } catch (error) {
    console.error("Erreur PUT /api/compte/adresses:", error);
    return NextResponse.json({ error: "Impossible de modifier cette adresse." }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return unauthorized();
    const id = new URL(request.url).searchParams.get("id");
    const address = user.adresses?.id(id);
    if (!address) return NextResponse.json({ error: "Adresse introuvable." }, { status: 404 });
    if (address.principale && user.adresses.length > 1) return NextResponse.json({ error: "Définissez une autre adresse principale avant de supprimer celle-ci." }, { status: 400 });
    user.adresses.pull(id);
    await user.save();
    return NextResponse.json({ adresses: user.adresses });
  } catch (error) {
    console.error("Erreur DELETE /api/compte/adresses:", error);
    return NextResponse.json({ error: "Impossible de supprimer cette adresse." }, { status: 500 });
  }
}
