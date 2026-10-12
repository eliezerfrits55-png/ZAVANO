import nodemailer from "nodemailer";

let transporter;

function getTransporter() {
  if (transporter) return transporter;
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASSWORD) return null;
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 465),
    secure: String(process.env.SMTP_SECURE || "true") === "true",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
  });
  return transporter;
}

export async function sendOrderReceipt({ order, customer, deliveryCode }) {
  const mailer = getTransporter();
  if (!mailer) return { sent: false, skipped: true };

  const products = order.items.map((item) => `${item.nom} × ${item.quantite}`).join("\n");
  const deliveryDay = new Intl.DateTimeFormat("fr-FR", { dateStyle: "full" }).format(order.deliveryDate);
  const from = process.env.SMTP_FROM || process.env.SMTP_USER;

  await mailer.sendMail({
    from,
    to: customer.email,
    subject: `Reçu de commande ZAVANO #${order._id.toString().slice(-6).toUpperCase()}`,
    text: `Bonjour ${customer.nom},\n\nNous avons bien reçu votre commande.\n\nProduits :\n${products}\n\nMontant versé : ${order.montantTotal.toLocaleString("fr-FR")} FCFA\nLivraison prévue : ${deliveryDay}, ${order.deliveryTime}\n\nCode unique de livraison : ${deliveryCode}\nPrésentez ce code uniquement au livreur à la réception. Il sera saisi ou scanné dans son application pour confirmer la livraison.\n\nMerci pour votre confiance,\nZAVANO`,
    html: `<div style="font-family:Arial,sans-serif;line-height:1.6;color:#20202a"><h2>Reçu de commande ZAVANO</h2><p>Bonjour ${customer.nom},</p><p>Nous avons bien reçu votre commande.</p><p><strong>Produits</strong><br>${products.replaceAll("\n", "<br>")}</p><p><strong>Montant versé :</strong> ${order.montantTotal.toLocaleString("fr-FR")} FCFA<br><strong>Livraison prévue :</strong> ${deliveryDay}, ${order.deliveryTime}</p><div style="padding:16px;background:#f3edff;border-radius:10px"><strong>Code unique de livraison</strong><br><span style="font-size:26px;letter-spacing:3px">${deliveryCode}</span></div><p>Présentez ce code uniquement au livreur à la réception. Il sera saisi ou scanné dans son application pour confirmer la livraison.</p><p>Merci pour votre confiance,<br>ZAVANO</p></div>`,
  });
  return { sent: true };
}
