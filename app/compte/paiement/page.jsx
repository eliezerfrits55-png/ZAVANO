import { Smartphone, ShieldCheck } from "lucide-react";

export default function MoyensPaiementPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-2">Moyens de paiement</h1>
      <p className="text-gray-400 text-sm mb-6">
        ZAVANO fonctionne exclusivement au Mobile Money — aucune carte bancaire à enregistrer.
        Le numéro utilisé pour payer t&apos;est simplement demandé à chaque commande.
      </p>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="card p-5">
          <Smartphone className="w-8 h-8 text-zavano-400 mb-3" />
          <h3 className="font-semibold">MTN Mobile Money</h3>
          <p className="text-sm text-gray-400 mt-1">Confirme le paiement par code PIN envoyé sur ton téléphone MTN.</p>
        </div>
        <div className="card p-5">
          <Smartphone className="w-8 h-8 text-zavano-400 mb-3" />
          <h3 className="font-semibold">Orange Money</h3>
          <p className="text-sm text-gray-400 mt-1">Confirme le paiement par code PIN envoyé sur ton téléphone Orange.</p>
        </div>
      </div>

      <div className="flex items-start gap-2 text-sm text-gray-500 mt-6">
        <ShieldCheck className="w-4 h-4 mt-0.5 shrink-0 text-zavano-400" />
        <p>Chaque transaction est sécurisée et vérifiée avant confirmation de la commande. L&apos;historique de tes paiements est visible depuis « Mes commandes ».</p>
      </div>
    </div>
  );
}
