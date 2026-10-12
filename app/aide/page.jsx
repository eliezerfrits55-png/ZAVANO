const faq = [
  { q: "Comment payer ma commande ?", r: "ZAVANO accepte MTN Mobile Money et Orange Money. Tu confirmes le paiement par code PIN envoyé sur ton téléphone au moment du checkout." },
  { q: "Comment suivre ma livraison ?", r: "Depuis « Mes commandes », chaque commande en cours affiche la position en temps réel du livreur sur la carte." },
  { q: "Puis-je annuler une commande ?", r: "Tant qu'elle n'est pas encore en préparation, contacte-nous via la page Contact pour l'annuler." },
  { q: "Comment devenir vendeur ?", r: "Inscris-toi en choisissant le profil « Vendeur », renseigne le nom de ta boutique, et publie tes premiers produits." },
];

export default function AidePage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="text-2xl font-bold mb-6">Centre d&apos;aide</h1>
      <div className="space-y-4">
        {faq.map((item) => (
          <div key={item.q} className="card p-5">
            <h3 className="font-semibold text-sm mb-1.5">{item.q}</h3>
            <p className="text-sm text-gray-400">{item.r}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
