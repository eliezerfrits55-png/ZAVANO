"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Copy, Gift, Link2, Share2, ShoppingBag, Users } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Button from "@/components/ui/Button";

export default function ParrainagePage() {
  const { user, loading: authLoading } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    fetch("/api/compte/parrainage")
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Impossible de charger le parrainage.");
        return result;
      })
      .then((result) => {
        if (!cancelled) setData(result);
      })
      .catch((requestError) => {
        if (!cancelled) setError(requestError.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [authLoading, user]);

  const referralLink = data?.referralCode
    ? `${origin}/inscription?ref=${encodeURIComponent(data.referralCode)}`
    : "";

  async function copyText(value) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("La copie automatique n'est pas disponible dans ce navigateur.");
    }
  }

  async function shareReferral() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Rejoins ZAVANO",
          text: "Inscris-toi sur ZAVANO avec mon code de parrainage.",
          url: referralLink,
        });
      } catch (shareError) {
        if (shareError.name !== "AbortError") setError("Le partage n'a pas pu être ouvert.");
      }
      return;
    }
    await copyText(referralLink);
  }

  return (
    <div className="max-w-5xl mx-auto px-4 lg:px-6 py-8 lg:py-10">
      <Link href="/compte" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition">
        <ArrowLeft className="w-4 h-4" /> Mon compte
      </Link>

      <header className="mt-7 mb-8">
        <p className="text-xs uppercase tracking-wider text-zavano-400 font-semibold">Invitez vos proches</p>
        <h1 className="text-2xl sm:text-3xl font-bold mt-2">Parrainage</h1>
        <p className="text-sm text-gray-400 mt-2">Partagez votre code et suivez les inscriptions liées à votre compte.</p>
      </header>

      {authLoading || loading ? (
        <p className="text-sm text-gray-400">Chargement du parrainage…</p>
      ) : !user ? (
        <section className="card p-6 max-w-xl">
          <h2 className="font-semibold">Connectez-vous pour accéder au parrainage</h2>
          <p className="text-sm text-gray-400 mt-2">Votre code et vos invitations sont associés à votre compte.</p>
          <Button as={Link} href="/connexion" className="mt-5">Se connecter</Button>
        </section>
      ) : error && !data ? (
        <p role="alert" className="text-sm text-red-300">{error}</p>
      ) : data ? (
        <div className="grid lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)] gap-6 lg:gap-8 items-start">
          <section className="card p-5 sm:p-7">
            <div className="flex items-start gap-3 pb-5 border-b border-white/5">
              <span className="w-10 h-10 rounded-lg bg-zavano-600/15 text-zavano-400 flex items-center justify-center shrink-0">
                <Gift className="w-5 h-5" />
              </span>
              <div>
                <h2 className="font-semibold">Votre code de parrainage</h2>
                <p className="text-xs text-gray-500 mt-1">Votre ami pourra le saisir pendant son inscription.</p>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs text-gray-500 mb-2">CODE PERSONNEL</p>
              <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                <div className="flex-1 min-w-0 bg-dark-900 border border-white/10 rounded-lg px-4 py-3 font-mono text-lg tracking-wider text-white select-all">
                  {data.referralCode}
                </div>
                <Button type="button" variant="secondary" onClick={() => copyText(data.referralCode)}>
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? "Copié" : "Copier le code"}
                </Button>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-xs text-gray-500 mb-2">LIEN D’INVITATION</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 min-w-0 flex items-center gap-2 bg-dark-900 border border-white/10 rounded-lg px-3 py-3 text-xs text-gray-400">
                  <Link2 className="w-4 h-4 shrink-0 text-zavano-400" />
                  <span className="truncate">{referralLink}</span>
                </div>
                <Button type="button" onClick={shareReferral}>
                  <Share2 className="w-4 h-4" /> Partager
                </Button>
              </div>
            </div>

            {error && <p role="status" className="text-xs text-red-300 mt-4">{error}</p>}
          </section>

          <section>
            <h2 className="font-semibold mb-3">Votre activité</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-3">
              <div className="card p-5 flex items-center gap-4">
                <span className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-300 flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-2xl font-bold">{data.referralCount}</p>
                  <p className="text-xs text-gray-500">Amis inscrits avec votre code</p>
                </div>
              </div>
              <div className="card p-5 flex items-center gap-4">
                <span className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-300 flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-2xl font-bold">{data.friendsWithOrders}</p>
                  <p className="text-xs text-gray-500">Amis ayant passé une commande</p>
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed mt-4">
              Le suivi des inscriptions et des commandes est affiché ici. Les récompenses ne sont pas encore créditées automatiquement.
            </p>
          </section>
        </div>
      ) : null}
    </div>
  );
}