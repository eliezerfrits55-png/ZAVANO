import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import { getCurrentUser } from "@/lib/getUser";

export const dynamic = "force-dynamic";

// GET /api/livreur/disponibles — commandes prêtes à être prises en charge
export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "livreur") {
      return NextResponse.json({ error: "Accès réservé aux livreurs." }, { status: 403 });
    }

    await connectDB();

    const commandes = await Order.find({
      livreurId: null,
      statutPaiement: "paye",
      statut: { $in: ["confirmee", "en_preparation"] },
    })
      .sort({ createdAt: 1 })
      .limit(50)
      .lean();

    return NextResponse.json({ commandes });
  } catch (err) {
    console.error("Erreur GET /api/livreur/disponibles:", err);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
