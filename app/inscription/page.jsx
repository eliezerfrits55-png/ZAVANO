"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Mail, Lock, Phone, Store, Gift } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function InscriptionPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({
    nom: "",
    email: "",
    telephone: "",
    password: "",
    confirm: "",
    role: "client",
    boutique: "",
    referralCode: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  useEffect(() => {
    const referralCode = new URLSearchParams(window.location.search).get("ref");
    if (referralCode) update("referralCode", referralCode.trim().toUpperCase());
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirm) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    setLoading(true);
    try {
      const user = await register({
        nom: form.nom,
        email: form.email,
        telephone: form.telephone,
        password: form.password,
        role: form.role,
        boutique: form.boutique,
        referralCode: form.role === "client" ? form.referralCode : "",
      });
      router.push(user.role === "vendeur" ? "/vendeur" : "/compte");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="card p-8">
        <h1 className="text-2xl font-bold mb-1">Créer un compte</h1>
        <p className="text-sm text-gray-400 mb-6">Rejoins ZAVANO en 1 minute.</p>

        {error && (
          <div className="mb-4 text-sm text-red-400 bg-red-900/20 border border-red-900/40 rounded-lg px-3 py-2">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-2 bg-dark-900 rounded-xl p-1 border border-purple-900/40">
            <button
              type="button"
              onClick={() => update("role", "client")}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
                form.role === "client" ? "bg-zavano-600 text-white" : "text-gray-400"
              }`}
            >
              Client
            </button>
            <button
              type="button"
              onClick={() => update("role", "vendeur")}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
                form.role === "vendeur" ? "bg-zavano-600 text-white" : "text-gray-400"
              }`}
            >
              Vendeur
            </button>
          </div>

          <Field icon={User} type="text" placeholder="Nom complet" value={form.nom} onChange={(v) => update("nom", v)} required />
          <Field icon={Mail} type="email" placeholder="toi@exemple.com" value={form.email} onChange={(v) => update("email", v)} required />
          <Field icon={Phone} type="tel" placeholder="6XX XXX XXX" value={form.telephone} onChange={(v) => update("telephone", v)} />

          {form.role === "vendeur" && (
            <Field icon={Store} type="text" placeholder="Nom de la boutique" value={form.boutique} onChange={(v) => update("boutique", v)} required />
          )}

          {form.role === "client" && (
            <Field icon={Gift} type="text" placeholder="Code de parrainage (facultatif)" value={form.referralCode} onChange={(v) => update("referralCode", v.toUpperCase())} />
          )}

          <Field icon={Lock} type="password" placeholder="Mot de passe (min. 6 caractères)" value={form.password} onChange={(v) => update("password", v)} required />
          <Field icon={Lock} type="password" placeholder="Confirmer le mot de passe" value={form.confirm} onChange={(v) => update("confirm", v)} required />

          <button type="submit" disabled={loading} className="btn-primary w-full py-2.5 disabled:opacity-60">
            {loading ? "Création..." : "Créer mon compte"}
          </button>
        </form>

        <p className="text-sm text-gray-400 mt-6 text-center">
          Déjà un compte ?{" "}
          <Link href="/connexion" className="text-zavano-400 hover:text-zavano-300 font-medium">
            Connecte-toi
          </Link>
        </p>
      </div>
    </div>
  );
}

function Field({ icon: Icon, ...props }) {
  return (
    <div>
      <div className="relative">
        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <input
          {...props}
          onChange={(e) => props.onChange(e.target.value)}
          className="w-full bg-dark-900 border border-purple-900/40 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-zavano-500"
        />
      </div>
    </div>
  );
}
