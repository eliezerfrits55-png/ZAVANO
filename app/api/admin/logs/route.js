import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Log from "@/models/Log";
import { getCurrentUser } from "@/lib/getUser";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Accès réservé aux admins." }, { status: 403 });
    }

    await connectDB();
    const logs = await Log.find().sort({ createdAt: -1 }).limit(200).lean();

    return NextResponse.json({ logs });
  } catch (err) {
    console.error("Erreur GET /api/admin/logs:", err);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
