"use client";

import { useEffect, useState } from "react";

const typeColor = {
  order_created: "text-blue-400",
  order_status_updated: "text-purple-400",
  payment_success: "text-green-400",
  payment_failed: "text-red-400",
  user_registered: "text-yellow-400",
  contact_message: "text-gray-400",
};

export default function AdminLogsPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/logs")
      .then((res) => res.json())
      .then((data) => setLogs(data.logs || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-1">Journal d&apos;activité</h1>
      <p className="text-gray-400 text-sm mb-6">
        Les 200 derniers événements système (inscriptions, commandes, paiements). Pas encore d&apos;agrégation par sévérité ni d&apos;alerting — utile pour un premier suivi manuel.
      </p>

      {loading ? (
        <p className="text-gray-400">Chargement...</p>
      ) : logs.length === 0 ? (
        <p className="text-gray-400 text-sm">Aucun événement enregistré pour le moment.</p>
      ) : (
        <div className="card divide-y divide-purple-900/20">
          {logs.map((log) => (
            <div key={log._id} className="p-3 flex items-start justify-between gap-4 text-sm">
              <span className={typeColor[log.type] || "text-gray-400"}>{log.message}</span>
              <span className="text-gray-600 text-xs whitespace-nowrap">{new Date(log.createdAt).toLocaleString("fr-FR")}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
