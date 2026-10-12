import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { generateReferralCode } from "@/lib/referral";
import { getCurrentUser } from "@/lib/getUser";
import Order from "@/models/Order";
import User from "@/models/User";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await getCurrentUser();
    if (!session) {
      return NextResponse.json({ error: "Vous devez être connecté." }, { status: 401 });
    }

    await connectDB();
    const user = await User.findById(session.id).select("referralCode");
    if (!user) {
      return NextResponse.json({ error: "Compte introuvable." }, { status: 404 });
    }

    if (!user.referralCode) {
      let referralCode = generateReferralCode();
      while (await User.exists({ referralCode })) {
        referralCode = generateReferralCode();
      }
      user.referralCode = referralCode;
      await user.save();
    }

    const referredUsers = await User.find({ referredBy: user._id }).select("_id").lean();
    const referredIds = referredUsers.map((referredUser) => referredUser._id);
    const friendsWithOrders = referredIds.length
      ? await Order.distinct("clientId", {
          clientId: { $in: referredIds },
          statut: { $ne: "annulee" },
        })
      : [];

    return NextResponse.json({
      referralCode: user.referralCode,
      referralCount: referredIds.length,
      friendsWithOrders: friendsWithOrders.length,
    });
  } catch (err) {
    console.error("Erreur GET /api/compte/parrainage:", err);
    return NextResponse.json({ error: "Impossible de charger vos parrainages." }, { status: 500 });
  }
}
