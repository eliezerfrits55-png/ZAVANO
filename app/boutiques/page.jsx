"use client";

import { useEffect, useState } from "react";
import { Store } from "lucide-react";
import EmptyState from "../../components/ui/EmptyState";

export default function BoutiquesPage() {
  const [boutiques, setBoutiques] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/vendeurs")
      .then((res) => res.json())
      .then((data) => setBoutiques(data.boutiques || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Boutiques ZAVANO</h1>

      {loading ? (
        <p className="text-gray-400">Chargement...</p>
      ) : boutiques.length === 0 ? (
        <EmptyState icon={Store} title="Aucune boutique pour le moment" description="Reviens bientôt, de nouveaux vendeurs rejoignent ZAVANO chaque semaine." />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {boutiques.map((b) => (
            <div key={b.id} className="card p-5">
              <div className="w-12 h-12 rounded-xl bg-zavano-600 flex items-center justify-center font-bold text-lg mb-3">
                {b.nom?.[0]?.toUpperCase()}
              </div>
              <h3 className="font-semibold">{b.nom}</h3>
              <p className="text-sm text-gray-400 mt-1">{b.nbProduits} produit{b.nbProduits > 1 ? "s" : ""}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
