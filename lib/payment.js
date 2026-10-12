/**
 * Intégration paiement Mobile Money.
 *
 * On passe par CinetPay, l'agrégateur le plus utilisé au Cameroun pour
 * accepter MTN Mobile Money ET Orange Money avec une seule intégration
 * (plutôt que deux intégrations séparées MTN MoMo API + Orange Money API,
 * qui demandent chacune leur propre contrat marchand).
 *
 * Tant que CINETPAY_API_KEY / CINETPAY_SITE_ID ne sont pas renseignées
 * dans .env.local, on reste en "mode simulation" : le paiement est
 * automatiquement marqué comme réussi après un court délai, ce qui
 * permet de développer/tester tout le flux commande sans compte marchand.
 *
 * Pour passer en production :
 * 1. Créer un compte sur https://cinetpay.com (ou le contact commercial CinetPay Cameroun)
 * 2. Renseigner CINETPAY_API_KEY et CINETPAY_SITE_ID dans .env.local
 * 3. Configurer l'URL de notification (webhook) sur le dashboard CinetPay :
 *    https://votre-domaine.cm/api/paiements/webhook
 */

const CINETPAY_API_KEY = process.env.CINETPAY_API_KEY;
const CINETPAY_SITE_ID = process.env.CINETPAY_SITE_ID;
const CINETPAY_BASE_URL = "https://api-checkout.cinetpay.com/v2";

export const PAIEMENT_SIMULE =
  process.env.NODE_ENV !== "production" && !CINETPAY_API_KEY && !CINETPAY_SITE_ID;

function verifierConfigurationCinetPay() {
  if (!CINETPAY_API_KEY || !CINETPAY_SITE_ID) {
    throw new Error("CINETPAY_API_KEY et CINETPAY_SITE_ID sont requis pour les paiements réels.");
  }
}

/**
 * Initie un paiement. Retourne { reference, lienPaiement, simule }.
 * En mode réel, lienPaiement redirige le client vers la page CinetPay
 * (choix MTN MoMo / Orange Money + saisie du code PIN opérateur).
 */
export async function initierPaiement({ commandeId, montant, telephone, nomClient, operateur }) {
  const reference = `ZV-${commandeId}-${Date.now()}`;

  if (PAIEMENT_SIMULE) {
    return { reference, lienPaiement: null, simule: true };
  }

  verifierConfigurationCinetPay();
  const notifyUrl = `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/api/paiements/webhook`;

  const res = await fetch(`${CINETPAY_BASE_URL}/payment`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      apikey: CINETPAY_API_KEY,
      site_id: CINETPAY_SITE_ID,
      transaction_id: reference,
      amount: montant,
      currency: "XAF",
      description: `Commande ZAVANO ${commandeId}`,
      customer_phone_number: telephone,
      customer_name: nomClient,
      channels: operateur === "orange_money" ? "ORANGE_MONEY_CM" : "MOBILE_MONEY",
      notify_url: notifyUrl,
    }),
  });

  const data = await res.json();
  if (data.code !== "201") {
    throw new Error(data.message || "Échec de l'initiation du paiement CinetPay.");
  }

  return { reference, lienPaiement: data.data.payment_url, simule: false };
}

/** Vérifie le statut d'un paiement auprès de CinetPay (appelé par le webhook). */
export async function verifierPaiement(reference) {
  if (PAIEMENT_SIMULE) {
    return { statut: "paye" };
  }

  verifierConfigurationCinetPay();
  const res = await fetch(`${CINETPAY_BASE_URL}/payment/check`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      apikey: CINETPAY_API_KEY,
      site_id: CINETPAY_SITE_ID,
      transaction_id: reference,
    }),
  });
  const data = await res.json();
  const ok = data.data?.status === "ACCEPTED";
  return { statut: ok ? "paye" : "echoue" };
}
