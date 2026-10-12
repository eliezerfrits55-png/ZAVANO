import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import Product from "@/models/Product";
import { getCurrentUser } from "@/lib/getUser";
import { logEvent } from "@/lib/logger";
import { createDeliveryCode, getDeliverySlot, hashDeliveryCode } from "@/lib/delivery";

// POST /api/commandes — crée une commande à partir du panier envoyé par le client
export async function POST(request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Connecte-toi pour passer commande." }, { status: 401 });
    }

    const body = await request.json();
    const { items, adresseLivraison, modePaiement } = body;

    if (!items?.length || !adresseLivraison?.telephone || !modePaiement) {
      return NextResponse.json({ error: "Panier, adresse et mode de paiement requis." }, { status: 400 });
    }

    await connectDB();

    // On revalide les prix et le vendeur depuis la base (jamais depuis le panier client)
    const produitIds = items.map((it) => it.id);
    const produitsDb = await Product.find({ _id: { $in: produitIds } });

    const orderItems = items.map((it) => {
      const p = produitsDb.find((pd) => pd._id.toString() === it.id);
      if (!p) throw new Error(`Produit ${it.id} introuvable.`);
      return {
        produitId: p._id,
        vendeurId: p.vendeurId,
        nom: p.nom,
        prix: p.prix,
        quantite: it.quantite,
      };
    });

    const montantProduits = orderItems.reduce((sum, it) => sum + it.prix * it.quantite, 0);
    const fraisLivraison = 1500;
    const montantTotal = montantProduits + fraisLivraison;
    const deliveryCode = createDeliveryCode();
    const { deliveryDate, deliveryTime } = getDeliverySlot();

    const order = await Order.create({
      clientId: user.id,
      items: orderItems,
      adresseLivraison,
      montantProduits,
      fraisLivraison,
      montantTotal,
      modePaiement,
      deliveryCodeHash: hashDeliveryCode(deliveryCode),
      deliveryCode,
      deliveryDate,
      deliveryTime,
    });

    await logEvent("order_created", `Commande ${order._id} créée par ${user.email}`, { orderId: order._id });

    const safeOrder = order.toObject();
    delete safeOrder.deliveryCodeHash;
    delete safeOrder.deliveryCode;
    return NextResponse.json({ commande: safeOrder }, { status: 201 });
  } catch (err) {
    console.error("Erreur POST /api/commandes:", err);
    return NextResponse.json({ error: err.message || "Erreur serveur." }, { status: 500 });
  }
}

// GET /api/commandes — liste filtrée selon le rôle de l'utilisateur connecté
export async function GET(request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Non authentifié." }, { status: 401 });
    }

    await connectDB();

    let query = {};
    if (user.role === "client") query = { clientId: user.id };
    else if (user.role === "vendeur") query = { "items.vendeurId": user.id };
    else if (user.role === "livreur") query = { livreurId: user.id };
    // admin : pas de filtre, voit tout

    const { searchParams } = new URL(request.url);
    const statut = searchParams.get("statut");
    if (statut) query.statut = statut;

    const commandes = await Order.find(query).select("-deliveryCodeHash").sort({ createdAt: -1 }).limit(100).lean();

    return NextResponse.json({ commandes });
  } catch (err) {
    console.error("Erreur GET /api/commandes:", err);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
