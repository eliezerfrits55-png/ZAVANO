export const metadata = { title: "Remboursement après une erreur de paiement | ZAVANO" };

export default function RemboursementPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-2xl font-bold mb-3">Remboursement après une erreur de paiement</h1>
      <p className="text-sm text-gray-500 mb-8">Que faire si votre paiement a échoué ou si vous avez été débité ?</p>
      <div className="text-gray-400 text-sm space-y-5 leading-relaxed">
        <p><strong className="text-white">Paiement refusé sans débit.</strong> Vérifiez votre solde et votre connexion, puis réessayez une seule fois. Une commande n&apos;est confirmée qu&apos;après validation du paiement.</p>
        <p><strong className="text-white">Paiement échoué mais compte débité.</strong> Ne relancez pas immédiatement la transaction. Contactez-nous dans les 48 heures avec votre numéro de commande, le numéro de téléphone utilisé, le montant et la date de la transaction. Ne communiquez jamais votre code PIN.</p>
        <p><strong className="text-white">Vérification et remboursement.</strong> Nous vérifions le statut auprès du prestataire de paiement. Si le débit n&apos;a pas été associé à une commande valide, le remboursement est demandé vers le même compte Mobile Money, selon les délais du prestataire.</p>
        <p><strong className="text-white">Produit ou commande à rembourser.</strong> Pour un article non conforme, défectueux ou une commande annulée, consultez la page <a href="/retours" className="text-zavano-300 hover:text-white underline">Retours &amp; remboursements</a>.</p>
        <p>Ouvrez une demande via <a href="/contact" className="text-zavano-300 hover:text-white underline">Contact</a> et joignez uniquement les informations nécessaires au traitement du dossier.</p>
      </div>
    </div>
  );
}
