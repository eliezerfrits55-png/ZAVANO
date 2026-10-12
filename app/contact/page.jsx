"use client";

import { useState } from "react";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

export default function ContactPage() {
  const [form, setForm] = useState({ nom: "", email: "", message: "" });
  const [envoye, setEnvoye] = useState(false);
  const [erreur, setErreur] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErreur("");
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Erreur lors de l'envoi.");
      setEnvoye(true);
    } catch (err) {
      setErreur(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (envoye) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <h1 className="text-xl font-bold mb-2">Message envoyé !</h1>
        <p className="text-gray-400">Notre équipe te répondra rapidement.</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <h1 className="text-2xl font-bold mb-6">Contacte-nous</h1>
      {erreur && <p className="text-sm text-red-400 mb-3">{erreur}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input placeholder="Nom" required value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} />
        <Input type="email" placeholder="Email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <textarea
          placeholder="Ton message"
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full bg-dark-900 border border-purple-900/40 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-zavano-500"
        />
        <Button type="submit" disabled={loading} className="w-full">{loading ? "Envoi..." : "Envoyer"}</Button>
      </form>
    </div>
  );
}
