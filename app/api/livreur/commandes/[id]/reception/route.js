import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import { getCurrentUser } from "@/lib/getUser";
import { deliveryCodeMatches } from "@/lib/delivery";
import { logEvent } from "@/lib/logger";

// POST /api/livreur/commandes/:id/reception
// Le scanner de l'application livreur peut envoyer directement le texte décodé.
export async function POST(request, { params }) {
  try {
    const { id } = await params;
    const user = await getCurrentUser();
    if (!user || user.role !== "livreur") {
      return NextResponse.json({ error: "Accès réservé aux livreurs." }, { status: 403 });
    }

    const { code } = await request.json();
    if (!code) return NextResponse.json({ error: "Le code de livraison est requis." }, { status: 400 });

    await connectDB();
    const order = await Order.findById(id).select("+deliveryCodeHash");
    if (!order) return NextResponse.json({ error: "Commande introuvable." }, { status: 404 });
    if (order.livreurId?.toString() !== user.id) {
      return NextResponse.json({ error: "Cette commande ne vous est pas assignée." }, { status: 403 });
    }
    if (order.statutPaiement !== "paye") {
      return NextResponse.json({ error: "Cette commande n'est pas encore payée." }, { status: 409 });
    }
    if (order.statut === "livree" || order.deliveredAt) {
      return NextResponse.json({ error: "Cette commande a déjà été livrée." }, { status: 409 });
    }
    if (!deliveryCodeMatches(code, order.deliveryCodeHash)) {
      return NextResponse.json({ error: "Code de livraison invalide." }, { status: 422 });
    }

    order.statut = "livree";
    order.deliveredAt = new Date();
    await order.save();
    await logEvent("order_delivered", `Commande ${order._id} livrée avec code validé`, { orderId: order._id, livreurId: user.id });

    return NextResponse.json({ ok: true, message: "Réception confirmée. Livraison validée.", commande: order });
  } catch (err) {
    console.error("Erreur validation réception:", err);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
