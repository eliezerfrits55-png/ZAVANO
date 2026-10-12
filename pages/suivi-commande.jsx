"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const LiveTrackingMap = dynamic(() => import("../components/LiveTrackingMap"), {
  ssr: false,
  loading: () => (
    <div className="h-[420px] flex items-center justify-center text-gray-400">
      Chargement de la carte...
    </div>
  ),
});

export default function SuiviCommandePage() {
  // Données d'exemple (à remplacer par fetch API)
  const order = {
    id: "ZV-12456",
    status: "En livraison",
    products: [
      { name: "Nike Air Force 1 '07", qty: 1, price: 25000 },
      { name: "Adidas Ultraboost 22", qty: 1, price: 25000 },
    ],
    total: 50000,
    deliveryPerson: {
      name: "Daniel O.",
      rating: 4.9,
      reviews: 128,
      avatar: "https://i.pravatar.cc/150?u=daniel",
      phone: "+237 6XX XXX XXX",
    },
    destination: {
      lat: 3.8667,
      lng: 11.5167,
      address: "Bastos, Rue 1754, Immeuble Kanga, Yaoundé",
    },
    initialPosition: {
      lat: 3.8480,
      lng: 11.5021,
    },
  };
  const [contactOpen, setContactOpen] = useState(false);
  const phoneNumber = order.deliveryPerson.phone.replace(/[^+\d]/g, "");
  const hasUsablePhone = !/[Xx]/.test(order.deliveryPerson.phone) && phoneNumber.length >= 8;

  const downloadInvoice = () => {
    const rows = order.products
      .map(
        (product) =>
          `<tr><td>${product.name}</td><td>${product.qty}</td><td>${product.price.toLocaleString("fr-FR")} FCFA</td></tr>`
      )
      .join("");
    const invoice = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Facture ${order.id}</title><style>body{font-family:Arial,sans-serif;max-width:760px;margin:40px auto;color:#222}h1{color:#6d28d9}table{width:100%;border-collapse:collapse;margin-top:24px}th,td{border-bottom:1px solid #ddd;padding:12px;text-align:left}tfoot td{font-weight:bold}</style></head><body><h1>ZAVANO</h1><h2>Facture ${order.id}</h2><p>Adresse de livraison : ${order.destination.address}</p><table><thead><tr><th>Article</th><th>Quantité</th><th>Prix</th></tr></thead><tbody>${rows}</tbody><tfoot><tr><td colspan="2">Total</td><td>${order.total.toLocaleString("fr-FR")} FCFA</td></tr></tfoot></table></body></html>`;
    const url = URL.createObjectURL(new Blob([invoice], { type: "text/html;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `facture-${order.id}.html`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#0f0f1a] text-white">
      {/* Header */}
      <header className="border-b border-purple-900/40 bg-[#12121f] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center font-bold text-xl">
            Z
          </div>
          <div>
            <h1 className="font-bold text-lg">Suivi de commande</h1>
            <p className="text-sm text-gray-400">N° {order.id}</p>
          </div>
        </div>
        <span className="bg-purple-600/20 text-purple-400 border border-purple-600/40 px-4 py-1.5 rounded-full text-sm font-medium">
          {order.status}
        </span>
      </header>

      <main className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Colonne gauche - Infos commande */}
        <div className="space-y-5">
          {/* Produits */}
          <div className="bg-[#1a1a2e] rounded-2xl p-5 border border-purple-900/30">
            <h2 className="font-semibold mb-4 text-purple-300">Articles commandés</h2>
            {order.products.map((p, i) => (
              <div key={i} className="flex justify-between items-center py-2 border-b border-gray-800 last:border-0">
                <div>
                  <p className="font-medium">{p.name}</p>
                  <p className="text-sm text-gray-400">x{p.qty}</p>
                </div>
                <p className="font-semibold">{p.price.toLocaleString("fr-FR")} FCFA</p>
              </div>
            ))}
            <div className="mt-4 pt-3 border-t border-purple-900/40 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span className="text-purple-400">{order.total.toLocaleString("fr-FR")} FCFA</span>
            </div>
          </div>

          {/* Adresse */}
          <div className="bg-[#1a1a2e] rounded-2xl p-5 border border-purple-900/30">
            <h2 className="font-semibold mb-3 text-purple-300">Adresse de livraison</h2>
            <p className="text-sm leading-relaxed text-gray-300">{order.destination.address}</p>
          </div>

          {/* Actions */}
          <div className="bg-[#1a1a2e] rounded-2xl p-5 border border-purple-900/30 space-y-3">
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="block text-center w-full bg-purple-600 hover:bg-purple-700 py-3 rounded-xl font-medium transition"
            >
              Contacter le livreur
            </button>
            <button
              type="button"
              onClick={downloadInvoice}
              className="w-full bg-transparent border border-purple-700 hover:bg-purple-900/30 py-3 rounded-xl font-medium transition"
            >
              Télécharger la facture
            </button>
          </div>
        </div>

        {/* Colonne droite - Carte live (prend 2 colonnes) */}
        <div className="lg:col-span-2">
          <div className="bg-[#1a1a2e] rounded-2xl p-1 border border-purple-900/30 overflow-hidden h-full min-h-[500px]">
            <LiveTrackingMap
              orderId={order.id}
              deliveryPerson={order.deliveryPerson}
              initialPosition={order.initialPosition}
              destination={order.destination}
            />
          </div>
        </div>

        {contactOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4" role="dialog" aria-modal="true" aria-labelledby="contact-driver-title">
            <div className="w-full max-w-sm rounded-2xl border border-purple-900/40 bg-[#1a1a2e] p-6 shadow-2xl">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 id="contact-driver-title" className="text-lg font-semibold">Contacter le livreur</h2>
                  <p className="text-sm text-gray-400 mt-1">{order.deliveryPerson.name}</p>
                </div>
                <button type="button" onClick={() => setContactOpen(false)} className="text-gray-400 hover:text-white text-xl" aria-label="Fermer">×</button>
              </div>
              <p className="text-sm text-gray-300 mt-5">Téléphone : <span className="font-medium">{order.deliveryPerson.phone}</span></p>
              {hasUsablePhone ? (
                <a href={`tel:${phoneNumber}`} className="block text-center bg-purple-600 hover:bg-purple-700 py-3 rounded-xl font-medium mt-5">Appeler le livreur</a>
              ) : (
                <p className="text-sm text-yellow-300 bg-yellow-900/20 border border-yellow-700/30 rounded-xl p-3 mt-5">Le numéro du livreur sera disponible dès qu’il sera assigné à cette commande.</p>
              )}
              <button type="button" onClick={() => setContactOpen(false)} className="w-full border border-purple-700 hover:bg-purple-900/30 py-3 rounded-xl font-medium mt-3">Fermer</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
