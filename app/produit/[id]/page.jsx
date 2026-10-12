"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Star, ShoppingCart, Minus, Plus, ArrowLeft, ShieldCheck, Truck } from "lucide-react";
import { useCart } from "../../../context/CartContext";
import Button from "../../../components/ui/Button";

export default function ProduitPage() {
  const { id } = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const [produit, setProduit] = useState(null);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState("");
  const [quantite, setQuantite] = useState(1);
  const [ajoute, setAjoute] = useState(false);

  useEffect(() => {
    fetch(`/api/produits/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.error) throw new Error(data.error);
        setProduit(data.produit);
      })
      .catch(() => setErreur("Produit introuvable."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="max-w-3xl mx-auto px-4 py-20 text-center text-gray-400">Chargement...</div>;
  if (erreur || !produit) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <p className="text-gray-400 mb-4">{erreur || "Produit introuvable."}</p>
        <Button onClick={() => router.push("/catalogue")}>Retour au catalogue</Button>
      </div>
    );
  }

  function handleAdd() {
    addToCart({ id: produit._id, nom: produit.nom, prix: produit.prix, image: produit.image }, quantite);
    setAjoute(true);
    setTimeout(() => setAjoute(false), 1500);
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 lg:px-6 py-8">
      <button onClick={() => router.back()} className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-white mb-6 transition">
        <ArrowLeft className="w-4 h-4" /> Retour
      </button>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="aspect-square bg-dark-600 rounded-2xl flex items-center justify-center text-[10rem] card">
          {produit.image}
        </div>

        <div>
          <p className="text-sm text-gray-500">{produit.marque} · {produit.categorie} · {produit.genre}</p>
          <h1 className="text-2xl font-bold mt-1">{produit.nom}</h1>

          <div className="flex items-center gap-1.5 text-sm text-yellow-400 mt-3">
            <Star className="w-4 h-4 fill-current" />
            <span className="font-medium">{produit.note || "—"}</span>
            <span className="text-gray-500">({produit.avis || 0} avis)</span>
          </div>

          <div className="flex items-baseline gap-3 mt-4">
            <span className="text-3xl font-bold text-zavano-400">{produit.prix.toLocaleString("fr-FR")} FCFA</span>
            {produit.ancienPrix && (
              <span className="text-gray-500 line-through">{produit.ancienPrix.toLocaleString("fr-FR")} FCFA</span>
            )}
          </div>

          {produit.description && <p className="text-gray-400 text-sm mt-4 leading-relaxed">{produit.description}</p>}

          <p className={`text-sm mt-4 ${produit.stock > 0 ? "text-green-400" : "text-red-400"}`}>
            {produit.stock > 0 ? `${produit.stock} en stock` : "Rupture de stock"}
          </p>

          <div className="flex items-center gap-4 mt-6">
            <div className="flex items-center gap-3 bg-dark-900 rounded-xl border border-purple-900/40 px-2">
              <button onClick={() => setQuantite((q) => Math.max(1, q - 1))} className="p-2 hover:text-zavano-400">
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-6 text-center">{quantite}</span>
              <button onClick={() => setQuantite((q) => q + 1)} className="p-2 hover:text-zavano-400">
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <Button onClick={handleAdd} disabled={produit.stock === 0} className="flex-1">
              <ShoppingCart className="w-4 h-4" />
              {ajoute ? "Ajouté au panier ✓" : "Ajouter au panier"}
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-6 text-sm text-gray-400">
            <div className="flex items-center gap-2"><Truck className="w-4 h-4 text-zavano-400" /> Livraison Yaoundé/Douala</div>
            <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-zavano-400" /> Vendeur vérifié ZAVANO</div>
          </div>
        </div>
      </div>
    </div>
  );
}
