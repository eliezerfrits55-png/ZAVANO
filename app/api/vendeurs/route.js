import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import Product from "@/models/Product";

export async function GET() {
  try {
    await connectDB();
    const vendeurs = await User.find({ role: "vendeur" }).select("nom boutique createdAt").lean();

    const boutiques = await Promise.all(
      vendeurs.map(async (v) => ({
        id: v._id,
        nom: v.boutique || v.nom,
        depuis: v.createdAt,
        nbProduits: await Product.countDocuments({ vendeurId: v._id }),
      }))
    );

    return NextResponse.json({ boutiques });
  } catch (err) {
    console.error("Erreur GET /api/vendeurs:", err);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
