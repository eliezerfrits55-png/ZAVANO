import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import { getCurrentUser } from "@/lib/getUser";
import { logEvent } from "@/lib/logger";
import { canAccessOrder } from "@/lib/orderAccess";

export async function GET(_request, { params }) {
  try {
    const { id } = await params;
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Non authentifié." }, { status: 401 });

    await connectDB();
    const order = await Order.findById(id).lean();
    if (!order) return NextResponse.json({ error: "Commande introuvable." }, { status: 404 });

    if (!canAccessOrder(user, order)) {
      return NextResponse.json({ error: "Accès refusé." }, { status: 403 });
    }

    return NextResponse.json({ commande: order });
  } catch (err) {
    console.error("Erreur GET /api/commandes/[id]:", err);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}

// PUT — met à jour le statut de la commande (vendeur concerné ou admin)
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const user = await getCurrentUser();
    if (!user || !["vendeur", "admin", "livreur"].includes(user.role)) {
      return NextResponse.json({ error: "Accès réservé aux vendeurs/livreurs/admin." }, { status: 403 });
    }

    await connectDB();
    const order = await Order.findById(id);
    if (!order) return NextResponse.json({ error: "Commande introuvable." }, { status: 404 });

    if (user.role === "vendeur" && !order.items.some((it) => it.vendeurId.toString() === user.id)) {
      return NextResponse.json({ error: "Cette commande ne contient aucun de vos produits." }, { status: 403 });
    }

    if (user.role === "livreur" && order.livreurId?.toString() !== user.id) {
      return NextResponse.json({ error: "Cette commande ne vous est pas assignée." }, { status: 403 });
    }

    const { statut } = await request.json();
    order.statut = statut;
    await order.save();

    await logEvent("order_status_updated", `Commande ${order._id} → ${statut}`, { orderId: order._id, statut });

    return NextResponse.json({ commande: order });
  } catch (err) {
    console.error("Erreur PUT /api/commandes/[id]:", err);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
