"use client";

import { useEffect, useState } from "react";
import DataTable from "../../../components/dashboard/DataTable";

export default function AdminVendeursPage() {
  const [vendeurs, setVendeurs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/vendeurs")
      .then((res) => res.json())
      .then((data) => setVendeurs(data.vendeurs || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Vendeurs ({vendeurs.length})</h1>

      {loading ? (
        <p className="text-gray-400">Chargement...</p>
      ) : (
        <div className="card p-4">
          <DataTable
            columns={["Boutique", "Contact", "Produits", "Inscrit le"]}
            rows={vendeurs}
            emptyMessage="Aucun vendeur inscrit pour le moment."
            renderRow={(v) => (
              <tr key={v._id}>
                <td className="py-3 px-3 font-medium">{v.boutique || v.nom}</td>
                <td className="py-3 px-3 text-gray-400">{v.email}</td>
                <td className="py-3 px-3">{v.nbProduits}</td>
                <td className="py-3 px-3 text-gray-400">{new Date(v.createdAt).toLocaleDateString("fr-FR")}</td>
              </tr>
            )}
          />
        </div>
      )}
    </div>
  );
}
