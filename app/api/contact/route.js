import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { logEvent } from "@/lib/logger";

export async function POST(request) {
  try {
    const { nom, email, message } = await request.json();
    if (!nom || !email || !message) {
      return NextResponse.json({ error: "Tous les champs sont requis." }, { status: 400 });
    }

    await connectDB();
    await logEvent("contact_message", `Message de ${nom} (${email})`, { message });

    // Note : aucun service d'envoi d'email n'est encore branché (SendGrid, Resend...).
    // Le message est pour l'instant uniquement visible dans /admin/logs.
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Erreur POST /api/contact:", err);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
