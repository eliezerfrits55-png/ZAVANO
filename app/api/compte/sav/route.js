import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/getUser";
import { logEvent } from "@/lib/logger";
import SupportTicket from "@/models/SupportTicket";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Vous devez être connecté." }, { status: 401 });
    }

    await connectDB();
    const tickets = await SupportTicket.find({ userId: user.id })
      .sort({ updatedAt: -1 })
      .limit(50)
      .lean();

    return NextResponse.json({ tickets });
  } catch (err) {
    console.error("Erreur GET /api/compte/sav:", err);
    return NextResponse.json({ error: "Impossible de charger vos demandes." }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Vous devez être connecté." }, { status: 401 });
    }

    const body = await request.json();
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const orderReference = typeof body.orderReference === "string" ? body.orderReference.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!subject || subject.length > 120) {
      return NextResponse.json({ error: "Choisissez un sujet valide." }, { status: 400 });
    }
    if (orderReference.length > 80) {
      return NextResponse.json({ error: "La référence de commande est trop longue." }, { status: 400 });
    }
    if (message.length < 10 || message.length > 3000) {
      return NextResponse.json({ error: "Le message doit contenir entre 10 et 3 000 caractères." }, { status: 400 });
    }

    await connectDB();
    const ticket = await SupportTicket.create({
      userId: user.id,
      subject,
      orderReference,
      message,
    });

    await logEvent("support_ticket_created", `Demande SAV ${ticket._id} créée par ${user.email}`, {
      ticketId: ticket._id,
      userId: user.id,
      subject,
    });

    return NextResponse.json({ ticket }, { status: 201 });
  } catch (err) {
    console.error("Erreur POST /api/compte/sav:", err);
    return NextResponse.json({ error: "Impossible d'enregistrer votre demande." }, { status: 500 });
  }
}