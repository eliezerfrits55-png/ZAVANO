"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Trash2, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "../../context/CartContext";

export default function PanierPage() {
  const { items, removeFromCart, updateQuantity, total } = useCart();
  const router = useRouter();

  if (items.length === 0) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-20 text-center">
        <ShoppingBag className="w-14 h-14 text-gray-600 mx-auto mb-4" />
        <h1 className="text-xl font-bold mb-2">Ton panier est vide</h1>
        <p className="text-gray-400 mb-6">Découvre nos produits et ajoute tes coups de cœur.</p>
        <Link href="/catalogue" className="btn-primary py-2.5 px-6 inline-block">
          Voir le catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-8">
      <h1 className="text-2xl font-bold mb-6">
        Mon panier <span className="text-gray-500 text-base font-normal">({items.length} article{items.length > 1 ? "s" : ""})</span>
      </h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Liste des articles */}
        <div className="flex-1 space-y-3">
          {items.map((item) => (
            <div key={item.id} className="card p-4 flex items-center gap-4">
              <div className="w-16 h-16 bg-dark-600 rounded-xl flex items-center justify-center text-3xl shrink-0">
                {item.image}
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-sm truncate">{item.nom}</h3>
                <p className="text-zavano-400 font-bold text-sm mt-1">{item.prix.toLocaleString("fr-FR")} FCFA</p>
              </div>

              <div className="flex items-center gap-2 bg-dark-900 rounded-lg border border-purple-900/40">
                <button
                  onClick={() => updateQuantity(item.id, item.quantite - 1)}
                  className="p-2 hover:text-zavano-400"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-sm w-5 text-center">{item.quantite}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantite + 1)}
                  className="p-2 hover:text-zavano-400"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <p className="w-24 text-right font-semibold text-sm hidden sm:block">
                {(item.prix * item.quantite).toLocaleString("fr-FR")} FCFA
              </p>

              <button
                onClick={() => removeFromCart(item.id)}
                className="p-2 text-gray-500 hover:text-red-400 transition"
                title="Retirer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Résumé */}
        <div className="w-full lg:w-80 shrink-0">
          <div className="card p-5 sticky top-24">
            <h2 className="font-semibold mb-4">Résumé</h2>
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>Sous-total</span>
              <span>{total.toLocaleString("fr-FR")} FCFA</span>
            </div>
            <div className="flex justify-between text-sm text-gray-400 mb-4">
              <span>Livraison</span>
              <span>Calculée à l&apos;étape suivante</span>
            </div>
            <div className="border-t border-purple-900/30 pt-4 flex justify-between font-bold mb-5">
              <span>Total</span>
              <span className="text-zavano-400">{total.toLocaleString("fr-FR")} FCFA</span>
            </div>
            <button onClick={() => router.push("/checkout")} className="btn-primary w-full py-2.5">Passer la commande</button>
            <p className="text-xs text-gray-500 text-center mt-3">
              Livraison Yaoundé/Douala · Paiement Mobile Money à l&apos;étape suivante.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
