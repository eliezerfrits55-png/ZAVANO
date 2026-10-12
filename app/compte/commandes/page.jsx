"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Package } from "lucide-react";
import Badge, { STATUT_COMMANDE_COULEUR, STATUT_COMMANDE_LABEL } from "../../../components/ui/Badge";
import EmptyState from "../../../components/ui/EmptyState";
import Button from "../../../components/ui/Button";

export default function MesCommandesPage() {
  const [commandes, setCommandes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/commandes")
      .then((res) => res.json())
      .then((data) => setCommandes(data.commandes || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Mes commandes</h1>

      {loading && <p className="text-gray-400">Chargement...</p>}

      {!loading && commandes.length === 0 && (
        <EmptyState
          icon={Package}
          title="Aucune commande pour le moment"
          description="Tes commandes apparaîtront ici une fois passées."
          action={<Button as="a" href="/catalogue">Voir le catalogue</Button>}
        />
      )}

      <div className="space-y-3">
        {commandes.map((c) => (
          <div key={c._id} className="card p-4 flex items-center justify-between gap-4 flex-wrap">
            <div>
              <p className="font-medium text-sm">Commande #{c._id.slice(-6).toUpperCase()}</p>
              <p className="text-xs text-gray-500 mt-0.5">{new Date(c.createdAt).toLocaleDateString("fr-FR")} · {c.items.length} article(s)</p>
            </div>
            <Badge color={STATUT_COMMANDE_COULEUR[c.statut]}>{STATUT_COMMANDE_LABEL[c.statut]}</Badge>
            <p className="font-bold text-zavano-400">{c.montantTotal.toLocaleString("fr-FR")} FCFA</p>
          </div>
        ))}
      </div>
    </div>
  );
}
