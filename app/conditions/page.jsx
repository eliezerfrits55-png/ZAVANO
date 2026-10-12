export const metadata = { title: "Conditions d'utilisation | ZAVANO" };

export default function ConditionsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-2xl font-bold mb-3">Conditions générales d&apos;utilisation</h1>
      <p className="text-sm text-gray-500 mb-8">Dernière mise à jour : 10 octobre 2026</p>
      <div className="text-gray-400 text-sm space-y-5 leading-relaxed">
        <p><strong className="text-white">1. Objet.</strong> ZAVANO met en relation des vendeurs et des clients au Cameroun pour l&apos;achat de chaussures, vêtements et accessoires.</p>
        <p><strong className="text-white">2. Compte utilisateur.</strong> Chaque utilisateur est responsable de la confidentialité de ses identifiants et de l&apos;exactitude des informations fournies.</p>
        <p><strong className="text-white">3. Commandes et paiement.</strong> Le paiement s&apos;effectue via Mobile Money (MTN ou Orange). La commande est confirmée après validation du paiement.</p>
        <p><strong className="text-white">4. Livraison.</strong> Les délais sont indicatifs et peuvent varier selon la zone géographique. Le client doit fournir une adresse et un numéro joignable.</p>
        <p><strong className="text-white">5. Vendeurs.</strong> Les vendeurs sont responsables de l&apos;exactitude des informations produits, de leur disponibilité et de la qualité des articles vendus.</p>
        <p><strong className="text-white">6. Remboursements.</strong> En cas d&apos;erreur de paiement, de débit sans commande valide ou de produit non conforme, consultez la page <a href="/remboursement" className="text-zavano-300 hover:text-white underline">Remboursement</a> et contactez le support avec les informations nécessaires uniquement.</p>
        <p><strong className="text-white">7. Données et cookies.</strong> L&apos;utilisation du service est soumise à notre <a href="/confidentialite" className="text-zavano-300 hover:text-white underline">politique de confidentialité</a> et à notre <a href="/cookies" className="text-zavano-300 hover:text-white underline">politique de cookies</a>.</p>
        <p><strong className="text-white">8. Modification.</strong> ZAVANO peut modifier ces conditions à tout moment. La date de mise à jour sera indiquée sur les pages concernées.</p>
      </div>
    </div>
  );
}
