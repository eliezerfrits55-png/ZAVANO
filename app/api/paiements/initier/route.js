import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import { getCurrentUser } from "@/lib/getUser";
import { initierPaiement, PAIEMENT_SIMULE, verifierPaiement } from "@/lib/payment";
import { logEvent } from "@/lib/logger";
import User from "@/models/User";
import { sendOrderReceipt } from "@/lib/email";

export async function POST(request) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Non authentifié." }, { status: 401 });

    const { commandeId } = await request.json();
    await connectDB();

    const order = await Order.findById(commandeId).select("+deliveryCode +deliveryCodeHash");
    if (!order) return NextResponse.json({ error: "Commande introuvable." }, { status: 404 });
    if (order.clientId.toString() !== user.id) {
      return NextResponse.json({ error: "Accès refusé." }, { status: 403 });
    }

    const { reference, lienPaiement, simule } = await initierPaiement({
      commandeId: order._id.toString(),
      montant: order.montantTotal,
      telephone: order.adresseLivraison.telephone,
      nomClient: order.adresseLivraison.nom,
      operateur: order.modePaiement,
    });

    order.referencePaiement = reference;
    await order.save();

    if (simule) {
      // Mode simulation (pas de CINETPAY_API_KEY configurée) : on valide
      // automatiquement le paiement pour ne pas bloquer le développement.
      const { statut } = await verifierPaiement(reference);
      order.statutPaiement = statut;
      if (statut === "paye") order.statut = "confirmee";
      await order.save();
      await logEvent("payment_success", `Paiement simulé réussi pour ${order._id}`, { orderId: order._id });
      if (!order.receiptSentAt && order.deliveryCode) {
        try {
          const customer = await User.findById(order.clientId).select("nom email").lean();
          const result = customer && await sendOrderReceipt({ order, customer, deliveryCode: order.deliveryCode });
          if (result?.sent) {
            order.receiptSentAt = new Date();
            await order.save();
          }
        } catch (emailError) {
          console.error("Erreur envoi reçu commande:", emailError);
        }
      }
    }

    return NextResponse.json({
      reference,
      lienPaiement,
      simule,
      statutPaiement: order.statutPaiement,
    });
  } catch (err) {
    console.error("Erreur POST /api/paiements/initier:", err);
    return NextResponse.json({ error: err.message || "Erreur serveur." }, { status: 500 });
  }
}
