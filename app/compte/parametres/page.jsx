"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bell,
  Check,
  KeyRound,
  LockKeyhole,
  Save,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

const defaultPreferences = {
  orderEmails: true,
  orderSms: true,
  offerEmails: false,
};

const sections = [
  { id: "profil", label: "Profil", icon: UserRound },
  { id: "securite", label: "Sécurité", icon: LockKeyhole },
  { id: "notifications", label: "Notifications", icon: Bell },
];

function PreferenceRow({ id, title, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-6 py-4 border-b border-white/5 last:border-0">
      <div className="min-w-0">
        <label htmlFor={id} className="block text-sm font-medium text-white cursor-pointer">
          {title}
        </label>
        <p className="text-xs text-gray-500 mt-1 leading-relaxed">{description}</p>
      </div>
      <label className="relative inline-flex items-center shrink-0 cursor-pointer">
        <input
          id={id}
          type="checkbox"
          role="switch"
          checked={checked}
          onChange={onChange}
          className="peer sr-only"
        />
        <span className="h-6 w-11 rounded-full bg-dark-600 border border-white/10 transition-colors peer-checked:bg-zavano-600 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-zavano-400 after:absolute after:left-1 after:top-1 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-5" />
      </label>
    </div>
  );
}

export default function AccountSettingsPage() {
  const { user, loading, refresh } = useAuth();
  const [profile, setProfile] = useState({ nom: "", email: "", telephone: "" });
  const [preferences, setPreferences] = useState(defaultPreferences);
  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    if (!user) return;
    setProfile({
      nom: user.nom || "",
      email: user.email || "",
      telephone: user.telephone || "",
    });
    setPreferences({ ...defaultPreferences, ...user.preferences });
  }, [user]);

  function updateProfile(event) {
    const { name, value } = event.target;
    setProfile((current) => ({ ...current, [name]: value }));
  }

  function updatePassword(event) {
    const { name, value } = event.target;
    setPasswords((current) => ({ ...current, [name]: value }));
  }

  function updatePreference(name, checked) {
    setPreferences((current) => ({ ...current, [name]: checked }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFeedback(null);

    const changingPassword = passwords.current || passwords.next || passwords.confirm;
    if (changingPassword && (!passwords.current || !passwords.next || !passwords.confirm)) {
      setFeedback({ type: "error", text: "Renseignez les trois champs pour changer votre mot de passe." });
      return;
    }
    if (passwords.next && passwords.next !== passwords.confirm) {
      setFeedback({ type: "error", text: "Les nouveaux mots de passe ne correspondent pas." });
      return;
    }

    setSaving(true);
    try {
      const response = await fetch("/api/auth/me", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...profile,
          preferences,
          currentPassword: passwords.current,
          newPassword: passwords.next,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "La mise à jour a échoué.");

      await refresh();
      setPasswords({ current: "", next: "", confirm: "" });
      setFeedback({ type: "success", text: "Vos paramètres ont été enregistrés." });
    } catch (error) {
      setFeedback({ type: "error", text: error.message });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-6 py-8 lg:py-10">
      <Link href="/compte" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition">
        <ArrowLeft className="w-4 h-4" /> Mon compte
      </Link>

      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mt-7 mb-8">
        <div>
          <p className="text-xs uppercase tracking-wider text-zavano-400 font-semibold">Espace personnel</p>
          <h1 className="text-2xl sm:text-3xl font-bold mt-2">Paramètres du compte</h1>
          <p className="text-sm text-gray-400 mt-2">Gérez vos informations, votre sécurité et vos préférences.</p>
        </div>
        {user && (
          <div className="flex items-center gap-2 text-xs text-gray-400 border border-white/10 rounded-lg px-3 py-2 w-fit">
            <span className="w-2 h-2 rounded-full bg-green-400" /> Compte actif
          </div>
        )}
      </header>

      {loading ? (
        <p className="text-sm text-gray-400">Chargement du compte…</p>
      ) : !user ? (
        <section className="card p-6 max-w-xl">
          <ShieldCheck className="w-6 h-6 text-zavano-400 mb-3" />
          <h2 className="font-semibold">Connectez-vous pour modifier vos paramètres</h2>
          <p className="text-sm text-gray-400 mt-2">Vos informations personnelles sont accessibles après connexion.</p>
          <Button as={Link} href="/connexion" className="mt-5">Se connecter</Button>
        </section>
      ) : (
        <div className="grid lg:grid-cols-[220px_minmax(0,1fr)] gap-6 lg:gap-10 items-start">
          <nav aria-label="Sections des paramètres" className="flex lg:flex-col gap-2 overflow-x-auto pb-1 lg:sticky lg:top-6">
            {sections.map(({ id, label, icon: Icon }) => (
              <a
                key={id}
                href={`#${id}`}
                className="inline-flex shrink-0 items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/5 transition"
              >
                <Icon className="w-4 h-4 text-gray-500" /> {label}
              </a>
            ))}
          </nav>

          <form onSubmit={handleSubmit} className="min-w-0 space-y-5">
            <section id="profil" className="card p-5 sm:p-6 scroll-mt-6">
              <div className="flex items-start gap-3 pb-5 border-b border-white/5">
                <span className="w-9 h-9 shrink-0 rounded-lg bg-zavano-600/15 text-zavano-400 flex items-center justify-center">
                  <UserRound className="w-4 h-4" />
                </span>
                <div>
                  <h2 className="font-semibold">Informations personnelles</h2>
                  <p className="text-xs text-gray-500 mt-1">Modifiez les coordonnées associées à votre compte.</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4 pt-5">
                <label className="text-sm text-gray-300 space-y-2">
                  Nom complet
                  <Input name="nom" value={profile.nom} onChange={updateProfile} autoComplete="name" required maxLength={100} />
                </label>
                <label className="text-sm text-gray-300 space-y-2">
                  Adresse e-mail
                  <Input name="email" type="email" value={profile.email} onChange={updateProfile} autoComplete="email" required maxLength={254} />
                </label>
                <label className="text-sm text-gray-300 space-y-2 sm:col-span-2">
                  Téléphone
                  <Input name="telephone" type="tel" value={profile.telephone} onChange={updateProfile} autoComplete="tel" maxLength={30} placeholder="6 70 00 00 00" />
                  <span className="block text-xs text-gray-500">Utilisé pour le suivi des commandes et la livraison.</span>
                </label>
              </div>
            </section>

            <section id="securite" className="card p-5 sm:p-6 scroll-mt-6">
              <div className="flex items-start gap-3 pb-5 border-b border-white/5">
                <span className="w-9 h-9 shrink-0 rounded-lg bg-blue-500/10 text-blue-300 flex items-center justify-center">
                  <KeyRound className="w-4 h-4" />
                </span>
                <div>
                  <h2 className="font-semibold">Sécurité du compte</h2>
                  <p className="text-xs text-gray-500 mt-1">Choisissez un mot de passe unique d’au moins 6 caractères.</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4 pt-5">
                <label className="text-sm text-gray-300 space-y-2 sm:col-span-2">
                  Mot de passe actuel
                  <Input name="current" type="password" value={passwords.current} onChange={updatePassword} autoComplete="current-password" />
                </label>
                <label className="text-sm text-gray-300 space-y-2">
                  Nouveau mot de passe
                  <Input name="next" type="password" value={passwords.next} onChange={updatePassword} autoComplete="new-password" minLength={6} />
                </label>
                <label className="text-sm text-gray-300 space-y-2">
                  Confirmer le nouveau mot de passe
                  <Input name="confirm" type="password" value={passwords.confirm} onChange={updatePassword} autoComplete="new-password" minLength={6} />
                </label>
              </div>
            </section>

            <section id="notifications" className="card p-5 sm:p-6 scroll-mt-6">
              <div className="flex items-start gap-3 pb-3 border-b border-white/5">
                <span className="w-9 h-9 shrink-0 rounded-lg bg-amber-500/10 text-amber-300 flex items-center justify-center">
                  <Bell className="w-4 h-4" />
                </span>
                <div>
                  <h2 className="font-semibold">Préférences de communication</h2>
                  <p className="text-xs text-gray-500 mt-1">Choisissez les messages que vous souhaitez recevoir.</p>
                </div>
              </div>
              <div className="pt-1">
                <PreferenceRow
                  id="order-emails"
                  title="Suivi des commandes par e-mail"
                  description="Confirmations, changements de statut et informations de livraison."
                  checked={preferences.orderEmails}
                  onChange={(event) => updatePreference("orderEmails", event.target.checked)}
                />
                <PreferenceRow
                  id="order-sms"
                  title="Alertes de livraison par SMS"
                  description="Messages importants concernant la préparation et la réception de vos colis."
                  checked={preferences.orderSms}
                  onChange={(event) => updatePreference("orderSms", event.target.checked)}
                />
                <PreferenceRow
                  id="offer-emails"
                  title="Offres et nouveautés par e-mail"
                  description="Promotions et nouvelles collections. Vous pouvez désactiver ces messages à tout moment."
                  checked={preferences.offerEmails}
                  onChange={(event) => updatePreference("offerEmails", event.target.checked)}
                />
              </div>
            </section>

            {feedback && (
              <p role="status" aria-live="polite" className={`flex items-center gap-2 text-sm ${feedback.type === "error" ? "text-red-400" : "text-green-400"}`}>
                {feedback.type === "success" && <Check className="w-4 h-4" />}
                {feedback.text}
              </p>
            )}

            <div className="flex justify-end border-t border-white/10 pt-5">
              <Button type="submit" disabled={saving}>
                <Save className="w-4 h-4" />
                {saving ? "Enregistrement…" : "Enregistrer les modifications"}
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}