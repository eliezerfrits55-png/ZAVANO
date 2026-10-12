"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import Modal from "../../../components/ui/Modal";
import EmptyState from "../../../components/ui/EmptyState";
import { Package } from "lucide-react";

const CATEGORIES = ["Sneakers", "Chaussures", "Sandales", "Vêtements", "Accessoires", "Sacs"];

export default function VendeurProduitsPage() {
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [erreur, setErreur] = useState("");
  const [form, setForm] = useState({ nom: "", prix: "", categorie: CATEGORIES[0], stock: "10", image: "👟" });

  function charger() {
    setLoading(true);
    fetch("/api/produits?mine=true&limit=50")
      .then((res) => res.json())
      .then((data) => setProduits(data.produits || []))
      .finally(() => setLoading(false));
  }

  useEffect(charger, []);

  async function handleCreate(e) {
    e.preventDefault();
    setErreur("");
    try {
      const res = await fetch("/api/produits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, prix: Number(form.prix), stock: Number(form.stock) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur lors de la création.");
      setModalOpen(false);
      setForm({ nom: "", prix: "", categorie: CATEGORIES[0], stock: "10", image: "👟" });
      charger();
    } catch (err) {
      setErreur(err.message);
    }
  }

  async function handleDelete(id) {
    setProduits((prev) => prev.filter((p) => p._id !== id));
    await fetch(`/api/produits/${id}`, { method: "DELETE" });
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Mes produits ({produits.length})</h1>
        <Button onClick={() => setModalOpen(true)}><Plus className="w-4 h-4" /> Ajouter un produit</Button>
      </div>

      {loading ? (
        <p className="text-gray-400">Chargement...</p>
      ) : produits.length === 0 ? (
        <EmptyState icon={Package} title="Aucun produit publié" description="Ajoute ton premier produit pour commencer à vendre." />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {produits.map((p) => (
            <div key={p._id} className="card p-4">
              <div className="aspect-square bg-dark-600 rounded-xl flex items-center justify-center text-4xl mb-3">{p.image}</div>
              <h3 className="font-medium text-sm">{p.nom}</h3>
              <p className="text-zavano-400 font-bold text-sm mt-1">{p.prix.toLocaleString("fr-FR")} FCFA</p>
              <p className="text-xs text-gray-500 mt-1">Stock : {p.stock}</p>
              <button onClick={() => handleDelete(p._id)} className="mt-3 text-xs text-red-400 hover:text-red-300 flex items-center gap-1">
                <Trash2 className="w-3.5 h-3.5" /> Supprimer
              </button>
            </div>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Nouveau produit">
        {erreur && <p className="text-sm text-red-400 mb-3">{erreur}</p>}
        <form onSubmit={handleCreate} className="space-y-3">
          <Input placeholder="Nom du produit" required value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} />
          <Input type="number" placeholder="Prix (FCFA)" required value={form.prix} onChange={(e) => setForm({ ...form, prix: e.target.value })} />
          <select
            value={form.categorie}
            onChange={(e) => setForm({ ...form, categorie: e.target.value })}
            className="w-full bg-dark-900 border border-purple-900/40 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-zavano-500"
          >
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <Input type="number" placeholder="Stock" required value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
          <Input placeholder="Emoji illustratif (ex: 👟) — en attendant l'upload de vraies photos" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
          <Button type="submit" className="w-full">Publier le produit</Button>
        </form>
      </Modal>
    </div>
  );
}
