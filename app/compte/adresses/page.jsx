"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MapPin, Phone, Plus, X, Pencil, Trash2 } from "lucide-react";

const emptyForm = { type: "Domicile", adresse: "", telephone: "", principale: false };

export default function MesAdressesPage() {
  const [adresses, setAdresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  async function loadAddresses() {
    setLoading(true);
    try {
      const response = await fetch("/api/compte/adresses");
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Impossible de charger vos adresses.");
      setAdresses(data.adresses || []);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadAddresses(); }, []);

  function openAddModal() {
    setEditingId(null);
    setForm({ ...emptyForm, principale: adresses.length === 0 });
    setError("");
    setModalOpen(true);
  }

  function openEditModal(address) {
    setEditingId(address._id);
    setForm({ type: address.type, adresse: address.adresse, telephone: address.telephone, principale: address.principale });
    setError("");
    setModalOpen(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/compte/adresses", {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingId ? { ...form, id: editingId } : form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Impossible d'enregistrer l'adresse.");
      setAdresses(data.adresses || []);
      setModalOpen(false);
      setForm(emptyForm);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function deleteAddress(id) {
    if (!window.confirm("Supprimer cette adresse ?")) return;
    const response = await fetch(`/api/compte/adresses?id=${id}`, { method: "DELETE" });
    const data = await response.json();
    if (!response.ok) return setError(data.error || "Impossible de supprimer l'adresse.");
    setAdresses(data.adresses || []);
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold">Mes adresses</h1>
          <p className="text-sm text-gray-400 mt-1">Gérez vos adresses de livraison.</p>
        </div>
        <Link href="/compte" className="text-sm text-zavano-400 hover:underline">Retour au compte</Link>
      </div>

      <button type="button" onClick={openAddModal} className="btn-primary flex items-center gap-2 mb-5">
        <Plus className="w-4 h-4" /> Ajouter une adresse
      </button>

      {error && <p className="mb-4 rounded-lg bg-red-900/30 border border-red-700/40 p-3 text-sm text-red-300">{error}</p>}
      {loading && <p className="text-sm text-gray-400">Chargement de vos adresses...</p>}
      {!loading && adresses.length === 0 && <div className="card p-8 text-center text-sm text-gray-400">Aucune adresse enregistrée. Cliquez sur « Ajouter une adresse ».</div>}

      <div className="grid gap-4 md:grid-cols-2">
        {adresses.map((address) => (
          <article key={address._id} className="card p-5">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-2"><MapPin className="w-5 h-5 text-zavano-400" /><h2 className="font-semibold">{address.type}</h2></div>
              {address.principale && <span className="text-[10px] bg-zavano-600/20 text-zavano-400 px-2 py-1 rounded">Principale</span>}
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">{address.adresse}</p>
            <p className="flex items-center gap-2 text-xs text-gray-500 mt-3"><Phone className="w-3.5 h-3.5" /> {address.telephone}</p>
            <div className="flex gap-4 mt-4 pt-3 border-t border-purple-900/20">
              <button type="button" onClick={() => openEditModal(address)} className="flex items-center gap-1 text-xs text-zavano-400 hover:underline"><Pencil className="w-3.5 h-3.5" /> Modifier</button>
              <button type="button" onClick={() => deleteAddress(address._id)} className="flex items-center gap-1 text-xs text-red-400 hover:underline"><Trash2 className="w-3.5 h-3.5" /> Supprimer</button>
            </div>
          </article>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" role="dialog" aria-modal="true" aria-labelledby="address-modal-title">
          <div className="card w-full max-w-lg p-6">
            <div className="flex items-center justify-between mb-5"><h2 id="address-modal-title" className="text-lg font-bold">{editingId ? "Modifier l'adresse" : "Ajouter une adresse"}</h2><button type="button" onClick={() => setModalOpen(false)} aria-label="Fermer"><X className="w-5 h-5 text-gray-400" /></button></div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="block text-sm">Type d&apos;adresse<select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="input mt-1 w-full"><option>Domicile</option><option>Travail</option><option>Chez un proche</option></select></label>
              <label className="block text-sm">Adresse<textarea required maxLength={300} value={form.adresse} onChange={(e) => setForm({ ...form, adresse: e.target.value })} className="input mt-1 w-full min-h-24" placeholder="Quartier, rue, immeuble..." /></label>
              <label className="block text-sm">Téléphone<input required maxLength={30} value={form.telephone} onChange={(e) => setForm({ ...form, telephone: e.target.value })} className="input mt-1 w-full" placeholder="6 00 00 00 00" /></label>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.principale} onChange={(e) => setForm({ ...form, principale: e.target.checked })} /> Définir comme adresse principale</label>
              {error && <p className="text-sm text-red-300">{error}</p>}
              <div className="flex justify-end gap-3 pt-2"><button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg bg-dark-700 text-sm">Annuler</button><button type="submit" disabled={saving} className="btn-primary">{saving ? "Enregistrement..." : "Enregistrer"}</button></div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
