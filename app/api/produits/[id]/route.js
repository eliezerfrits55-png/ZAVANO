import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import { getCurrentUser } from "@/lib/getUser";

async function findOwned(id, user) {
  const product = await Product.findById(id);
  if (!product) return { error: "Produit introuvable.", status: 404 };
  if (
    user.role !== "admin" &&
    product.vendeurId.toString() !== user.id
  ) {
    return { error: "Vous ne pouvez modifier que vos propres produits.", status: 403 };
  }
  return { product };
}

export async function GET(_request, { params }) {
  try {
    const { id } = await params;
    await connectDB();
    const product = await Product.findById(id).lean();
    if (!product) {
      return NextResponse.json({ error: "Produit introuvable." }, { status: 404 });
    }
    return NextResponse.json({ produit: product });
  } catch (err) {
    console.error("Erreur GET /api/produits/[id]:", err);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Non authentifié." }, { status: 401 });
    }

    await connectDB();
    const { error, status, product } = await findOwned(id, user);
    if (error) return NextResponse.json({ error }, { status });

    const body = await request.json();
    delete body.vendeurId; // on ne laisse jamais changer le propriétaire via l'API

    Object.assign(product, body);
    await product.save();

    return NextResponse.json({ produit: product });
  } catch (err) {
    console.error("Erreur PUT /api/produits/[id]:", err);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}

export async function DELETE(_request, { params }) {
  try {
    const { id } = await params;
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Non authentifié." }, { status: 401 });
    }

    await connectDB();
    const { error, status, product } = await findOwned(id, user);
    if (error) return NextResponse.json({ error }, { status });

    await product.deleteOne();
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Erreur DELETE /api/produits/[id]:", err);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
