"use client";

import { useEffect, useState } from "react";
import DataTable from "../../../components/dashboard/DataTable";
import Badge from "../../../components/ui/Badge";

export default function AdminPaiementsPage() {
  const [commandes, setCommandes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/commandes")
      .then((res) => res.json())
      .then((data) => setCommandes(data.commandes || []))
      .finally(() => setLoading(false));
  }, []);

  const total = commandes.filter((c) => c.statutPaiement === "paye").reduce((s, c) => s + c.montantTotal, 0);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-1">Paiements</h1>
      <p className="text-gray-400 text-sm mb-6">Total encaissé : <span className="text-zavano-400 font-semibold">{total.toLocaleString("fr-FR")} FCFA</span></p>

      {loading ? (
        <p className="text-gray-400">Chargement...</p>
      ) : (
        <div className="card p-4">
          <DataTable
            columns={["Référence", "Commande", "Mode", "Montant", "Statut"]}
            rows={commandes}
            emptyMessage="Aucun paiement enregistré."
            renderRow={(c) => (
              <tr key={c._id}>
                <td className="py-3 px-3 font-mono text-xs text-gray-400">{c.referencePaiement || "—"}</td>
                <td className="py-3 px-3">#{c._id.slice(-6).toUpperCase()}</td>
                <td className="py-3 px-3 text-gray-400">{c.modePaiement === "mtn_momo" ? "MTN MoMo" : "Orange Money"}</td>
                <td className="py-3 px-3">{c.montantTotal.toLocaleString("fr-FR")} FCFA</td>
                <td className="py-3 px-3">
                  <Badge color={c.statutPaiement === "paye" ? "green" : c.statutPaiement === "echoue" ? "red" : "gray"}>
                    {c.statutPaiement === "paye" ? "Payé" : c.statutPaiement === "echoue" ? "Échoué" : "En attente"}
                  </Badge>
                </td>
              </tr>
            )}
          />
        </div>
      )}
    </div>
  );
}
