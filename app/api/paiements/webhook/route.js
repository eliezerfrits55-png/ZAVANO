import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import { verifierPaiement } from "@/lib/payment";
import { logEvent } from "@/lib/logger";
import User from "@/models/User";
import { sendOrderReceipt } from "@/lib/email";

// CinetPay appelle cette URL en POST (form-urlencoded ou JSON selon config)
// avec au minimum `cpm_trans_id` (= notre `reference`).
export async function POST(request) {
  try {
    let transactionId;
    const contentType = request.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
      const body = await request.json();
      transactionId = body.cpm_trans_id || body.transaction_id;
    } else {
      const form = await request.formData();
      transactionId = form.get("cpm_trans_id");
    }

    if (!transactionId) {
      return NextResponse.json({ error: "transaction_id manquant." }, { status: 400 });
    }

    await connectDB();
    const order = await Order.findOne({ referencePaiement: transactionId }).select("+deliveryCode +deliveryCodeHash");
    if (!order) {
      return NextResponse.json({ error: "Commande introuvable pour cette transaction." }, { status: 404 });
    }

    const { statut } = await verifierPaiement(transactionId);
    order.statutPaiement = statut;
    if (statut === "paye") order.statut = "confirmee";
    await order.save();

    if (statut === "paye" && !order.receiptSentAt && order.deliveryCode) {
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

    await logEvent(
      statut === "paye" ? "payment_success" : "payment_failed",
      `Webhook CinetPay: commande ${order._id} → ${statut}`,
      { orderId: order._id }
    );

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Erreur webhook paiement:", err);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
