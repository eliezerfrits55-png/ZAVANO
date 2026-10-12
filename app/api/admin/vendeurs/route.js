import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import Product from "@/models/Product";
import { getCurrentUser } from "@/lib/getUser";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Accès réservé aux admins." }, { status: 403 });
    }

    await connectDB();
    const vendeurs = await User.find({ role: "vendeur" }).sort({ createdAt: -1 }).lean();

    // Petit enrichissement : nombre de produits par vendeur
    const vendeursAvecStats = await Promise.all(
      vendeurs.map(async (v) => ({
        ...v,
        nbProduits: await Product.countDocuments({ vendeurId: v._id }),
      }))
    );

    return NextResponse.json({ vendeurs: vendeursAvecStats });
  } catch (err) {
    console.error("Erreur GET /api/admin/vendeurs:", err);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
