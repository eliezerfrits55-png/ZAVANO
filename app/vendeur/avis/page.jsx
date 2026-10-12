import Link from "next/link";
import { Star } from "lucide-react";

const avis = [
  { id: 1, client: "Jean Paul", produit: "Nike Air Force 1 '07", note: 5, commentaire: "Très bon produit, conforme à la description." },
  { id: 2, client: "Sarah B.", produit: "Adidas Ultraboost 22", note: 4, commentaire: "Livraison rapide et produit de qualité." },
  { id: 3, client: "Marie L.", produit: "Puma RS-X Reinvent", note: 5, commentaire: "Je recommande cette boutique." },
];

export default function AvisVendeurPage() {
  return (
    <main className="min-h-screen bg-dark-900 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold">Avis clients</h1>
            <p className="text-sm text-gray-400 mt-1">Consultez les retours de vos clients.</p>
          </div>
          <Link href="/vendeur" className="text-sm text-zavano-400 hover:underline">Retour au tableau de bord</Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          <div className="card p-4"><p className="text-sm text-gray-400">Note moyenne</p><p className="text-2xl font-bold mt-1">4.8 / 5</p></div>
          <div className="card p-4"><p className="text-sm text-gray-400">Avis reçus</p><p className="text-2xl font-bold mt-1">215</p></div>
          <div className="card p-4"><p className="text-sm text-gray-400">Avis positifs</p><p className="text-2xl font-bold mt-1 text-green-400">96%</p></div>
        </div>

        <div className="space-y-3">
          {avis.map((avisClient) => (
            <article key={avisClient.id} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-semibold">{avisClient.client}</h2>
                  <p className="text-xs text-gray-500 mt-1">{avisClient.produit}</p>
                </div>
                <div className="flex items-center gap-1 text-yellow-400" aria-label={`${avisClient.note} sur 5`}>
                  {[1, 2, 3, 4, 5].map((etoile) => <Star key={etoile} className={`w-4 h-4 ${etoile <= avisClient.note ? "fill-current" : "text-gray-600"}`} />)}
                </div>
              </div>
              <p className="text-sm text-gray-300 mt-4">{avisClient.commentaire}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
