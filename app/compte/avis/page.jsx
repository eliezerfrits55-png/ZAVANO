"use client";

import Link from "next/link";
import { MessageSquare, Star } from "lucide-react";

const avis = [
  {
    id: 1,
    produit: "Nike Air Force 1 '07",
    note: 5,
    date: "14 juin 2024",
    commentaire: "Très bonne qualité et livraison rapide.",
  },
  {
    id: 2,
    produit: "Sac à dos Urban Pro",
    note: 4,
    date: "10 juin 2024",
    commentaire: "Produit conforme à la description.",
  },
];

function Etoiles({ note }) {
  return (
    <div className="flex items-center gap-1 text-yellow-400" aria-label={`${note} sur 5`}>
      {[1, 2, 3, 4, 5].map((etoile) => (
        <Star key={etoile} className={`w-4 h-4 ${etoile <= note ? "fill-current" : "text-gray-600"}`} />
      ))}
    </div>
  );
}

export default function MesAvisPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold">Mes avis</h1>
          <p className="text-sm text-gray-400 mt-1">Retrouvez les avis laissés sur vos commandes.</p>
        </div>
        <Link href="/compte" className="text-sm text-zavano-400 hover:underline">Retour au compte</Link>
      </div>

      {avis.length === 0 ? (
        <div className="card p-10 text-center">
          <MessageSquare className="w-10 h-10 text-gray-500 mx-auto mb-3" />
          <h2 className="font-semibold">Aucun avis pour le moment</h2>
          <p className="text-sm text-gray-400 mt-1">Vos avis apparaîtront ici après une commande livrée.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {avis.map((avisClient) => (
            <article key={avisClient.id} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-semibold">{avisClient.produit}</h2>
                  <p className="text-xs text-gray-500 mt-1">Publié le {avisClient.date}</p>
                </div>
                <Etoiles note={avisClient.note} />
              </div>
              <p className="text-sm text-gray-300 mt-4">{avisClient.commentaire}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
