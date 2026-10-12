"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Phone, User as UserIcon, Smartphone, CheckCircle2 } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [form, setForm] = useState({ nom: "", telephone: "", ville: "Yaoundé", quartier: "", details: "" });
  const [modePaiement, setModePaiement] = useState("mtn_momo");
  const [loading, setLoading] = useState(false);
  const [erreur, setErreur] = useState("");
  const [succes, setSucces] = useState(false);

  const fraisLivraison = 1500;

  useEffect(() => {
    if (!authLoading && !user) router.replace("/connexion?next=/checkout");
  }, [authLoading, user, router]);

  useEffect(() => {
    if (!authLoading && user && items.length === 0 && !succes) router.replace("/panier");
  }, [authLoading, user, items.length, succes, router]);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  if (authLoading || !user || (items.length === 0 && !succes)) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    setErreur("");
    setLoading(true);

    try {
      const resCommande = await fetch("/api/commandes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, adresseLivraison: form, modePaiement }),
      });
      const dataCommande = await resCommande.json();
      if (!resCommande.ok) throw new Error(dataCommande.error || "Impossible de créer la commande.");

      const resPaiement = await fetch("/api/paiements/initier", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ commandeId: dataCommande.commande._id }),
      });
      const dataPaiement = await resPaiement.json();
      if (!resPaiement.ok) throw new Error(dataPaiement.error || "Échec du paiement.");

      clearCart();

      if (dataPaiement.lienPaiement) {
        // Paiement réel CinetPay : redirection vers la page de saisie du code MoMo/OM
        window.location.href = dataPaiement.lienPaiement;
        return;
      }

      // Mode simulation : paiement déjà validé côté serveur
      setSucces(true);
    } catch (err) {
      setErreur(`${err.message} Si ton compte a été débité, consulte la page de remboursement.`);
    } finally {
      setLoading(false);
    }
  }

  if (succes) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <CheckCircle2 className="w-14 h-14 text-green-400 mx-auto mb-4" />
        <h1 className="text-xl font-bold mb-2">Commande confirmée !</h1>
        <p className="text-gray-400 mb-6">Ton paiement a été reçu. Tu peux suivre ta commande depuis ton compte.</p>
        <Button as="a" href="/compte/commandes">Voir mes commandes</Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Finaliser la commande</h1>

      {erreur && (
        <div className="mb-4 text-sm text-red-400 bg-red-900/20 border border-red-900/40 rounded-lg px-3 py-2">{erreur}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="card p-5 space-y-4">
          <h2 className="font-semibold flex items-center gap-2"><MapPin className="w-4 h-4 text-zavano-400" /> Adresse de livraison</h2>
          <Input icon={UserIcon} placeholder="Nom complet" required value={form.nom} onChange={(e) => update("nom", e.target.value)} />
          <Input icon={Phone} placeholder="Téléphone (pour le livreur)" required value={form.telephone} onChange={(e) => update("telephone", e.target.value)} />
          <div className="grid grid-cols-2 gap-3">
            <Input placeholder="Ville" required value={form.ville} onChange={(e) => update("ville", e.target.value)} />
            <Input placeholder="Quartier" required value={form.quartier} onChange={(e) => update("quartier", e.target.value)} />
          </div>
          <Input placeholder="Point de repère / détails (facultatif)" value={form.details} onChange={(e) => update("details", e.target.value)} />
        </div>

        <div className="card p-5">
          <h2 className="font-semibold flex items-center gap-2 mb-4"><Smartphone className="w-4 h-4 text-zavano-400" /> Mode de paiement</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: "mtn_momo", label: "MTN Mobile Money" },
              { value: "orange_money", label: "Orange Money" },
            ].map((opt) => (
              <button
                type="button"
                key={opt.value}
                onClick={() => setModePaiement(opt.value)}
                className={`py-3 rounded-xl text-sm font-medium border transition ${
                  modePaiement === opt.value
                    ? "bg-zavano-600 border-zavano-500 text-white"
                    : "bg-dark-900 border-purple-900/40 text-gray-400"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-3">
            Tu recevras une demande de confirmation par code PIN sur ton téléphone.
          </p>
        </div>

        <div className="card p-5">
          <div className="flex justify-between text-sm text-gray-400 mb-1">
            <span>Sous-total</span>
            <span>{total.toLocaleString("fr-FR")} FCFA</span>
          </div>
          <div className="flex justify-between text-sm text-gray-400 mb-3">
            <span>Livraison</span>
            <span>{fraisLivraison.toLocaleString("fr-FR")} FCFA</span>
          </div>
          <div className="flex justify-between font-bold border-t border-purple-900/30 pt-3">
            <span>Total</span>
            <span className="text-zavano-400">{(total + fraisLivraison).toLocaleString("fr-FR")} FCFA</span>
          </div>
        </div>

        <Button type="submit" disabled={loading} className="w-full py-3">
          {loading ? "Traitement..." : "Payer maintenant"}
        </Button>
      </form>
    </div>
  );
}
