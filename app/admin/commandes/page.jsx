"use client";

import { useEffect, useState } from "react";
import DataTable from "../../../components/dashboard/DataTable";
import Badge, { STATUT_COMMANDE_COULEUR, STATUT_COMMANDE_LABEL } from "../../../components/ui/Badge";

const STATUTS = ["en_attente", "confirmee", "en_preparation", "en_livraison", "livree", "annulee"];

export default function AdminCommandesPage() {
  const [commandes, setCommandes] = useState([]);
  const [loading, setLoading] = useState(true);

  function charger() {
    fetch("/api/commandes")
      .then((res) => res.json())
      .then((data) => setCommandes(data.commandes || []))
      .finally(() => setLoading(false));
  }

  useEffect(charger, []);

  async function changerStatut(id, statut) {
    setCommandes((prev) => prev.map((c) => (c._id === id ? { ...c, statut } : c)));
    await fetch(`/api/commandes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ statut }),
    });
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Toutes les commandes</h1>

      {loading ? (
        <p className="text-gray-400">Chargement...</p>
      ) : (
        <div className="card p-4">
          <DataTable
            columns={["Commande", "Date", "Montant", "Paiement", "Statut"]}
            rows={commandes}
            emptyMessage="Aucune commande enregistrée."
            renderRow={(c) => (
              <tr key={c._id}>
                <td className="py-3 px-3 font-medium">#{c._id.slice(-6).toUpperCase()}</td>
                <td className="py-3 px-3 text-gray-400">{new Date(c.createdAt).toLocaleDateString("fr-FR")}</td>
                <td className="py-3 px-3">{c.montantTotal.toLocaleString("fr-FR")} FCFA</td>
                <td className="py-3 px-3">
                  <Badge color={c.statutPaiement === "paye" ? "green" : c.statutPaiement === "echoue" ? "red" : "gray"}>
                    {c.statutPaiement === "paye" ? "Payé" : c.statutPaiement === "echoue" ? "Échoué" : "En attente"}
                  </Badge>
                </td>
                <td className="py-3 px-3">
                  <select
                    value={c.statut}
                    onChange={(e) => changerStatut(c._id, e.target.value)}
                    className="bg-dark-900 border border-purple-900/40 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-zavano-500"
                  >
                    {STATUTS.map((s) => (
                      <option key={s} value={s}>{STATUT_COMMANDE_LABEL[s]}</option>
                    ))}
                  </select>
                </td>
              </tr>
            )}
          />
        </div>
      )}
    </div>
  );
}
