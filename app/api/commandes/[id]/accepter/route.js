import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import { getCurrentUser } from "@/lib/getUser";
import { logEvent } from "@/lib/logger";

export async function POST(_request, { params }) {
  try {
    const { id } = await params;
    const user = await getCurrentUser();
    if (!user || user.role !== "livreur") {
      return NextResponse.json({ error: "Accès réservé aux livreurs." }, { status: 403 });
    }

    await connectDB();
    const order = await Order.findById(id);
    if (!order) return NextResponse.json({ error: "Commande introuvable." }, { status: 404 });

    if (order.livreurId) {
      return NextResponse.json({ error: "Cette commande a déjà un livreur assigné." }, { status: 409 });
    }

    order.livreurId = user.id;
    order.statut = "en_livraison";
    await order.save();

    await logEvent("order_assigned", `Commande ${order._id} prise en charge par ${user.email}`, {
      orderId: order._id,
      livreurId: user.id,
    });

    return NextResponse.json({ commande: order });
  } catch (err) {
    console.error("Erreur POST /api/commandes/[id]/accepter:", err);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
