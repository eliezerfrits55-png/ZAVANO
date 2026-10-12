import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { signSocketToken } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/getUser";
import { canAccessOrder } from "@/lib/orderAccess";
import Order from "@/models/Order";

export async function GET(request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Non authentifié." }, { status: 401 });
  }

  const orderId = new URL(request.url).searchParams.get("orderId");
  if (!orderId || !mongoose.Types.ObjectId.isValid(orderId)) {
    return NextResponse.json({ error: "Identifiant de commande invalide." }, { status: 400 });
  }

  await connectDB();
  const order = await Order.findById(orderId).lean();
  if (!order || !canAccessOrder(user, order)) {
    return NextResponse.json({ error: "Accès refusé à cette commande." }, { status: 403 });
  }

  const token = await signSocketToken({
    id: user.id,
    nom: user.nom,
    email: user.email,
    role: user.role,
    orderId: order._id.toString(),
  });
  return NextResponse.json({ token });
}
