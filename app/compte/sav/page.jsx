"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle, Clock3, LifeBuoy, MessageSquareText, Send } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

const subjects = [
  "Commande et livraison",
  "Paiement",
  "Retour et remboursement",
  "Mon compte",
  "Autre demande",
];

const statusLabels = {
  open: { label: "Ouvert", className: "text-amber-300 bg-amber-400/10" },
  in_progress: { label: "En cours", className: "text-sky-300 bg-sky-400/10" },
  resolved: { label: "Résolu", className: "text-emerald-300 bg-emerald-400/10" },
};

const initialForm = { subject: subjects[0], orderReference: "", message: "" };

function formatDate(value) {
  return new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export default function SupportPage() {
  const { user, loading: authLoading } = useAuth();
  const [tickets, setTickets] = useState([]);
  const [ticketsLoading, setTicketsLoading] = useState(true);
  const [ticketsError, setTicketsError] = useState("");
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setTicketsLoading(false);
      return;
    }

    let cancelled = false;
    fetch("/api/compte/sav")
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Impossible de charger vos demandes.");
        return data;
      })
      .then((data) => {
        if (!cancelled) setTickets(data.tickets || []);
      })
      .catch((error) => {
        if (!cancelled) setTicketsError(error.message);
      })
      .finally(() => {
        if (!cancelled) setTicketsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [authLoading, user]);

  function updateForm(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/compte/sav", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Impossible d'enregistrer votre demande.");

      setTickets((current) => [data.ticket, ...current]);
      setForm(initialForm);
      setFeedback({ type: "success", text: "Votre demande est enregistrée dans votre espace SAV." });
    } catch (error) {
      setFeedback({ type: "error", text: error.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-6 py-8 lg:py-10">
      <Link href="/compte" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition">
        <ArrowLeft className="w-4 h-4" /> Mon compte
      </Link>

      <header className="mt-7 mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-zavano-400 font-semibold">Aide personnalisée</p>
          <h1 className="text-2xl sm:text-3xl font-bold mt-2">Mes tickets & SAV</h1>
          <p className="text-sm text-gray-400 mt-2">Envoyez une demande et retrouvez son suivi dans votre espace.</p>
        </div>
        <LifeBuoy className="hidden sm:block w-8 h-8 text-zavano-400" />
      </header>

      {authLoading ? (
        <p className="text-sm text-gray-400">Chargement du compte…</p>
      ) : !user ? (
        <section className="card p-6 max-w-xl">
          <h2 className="font-semibold">Connectez-vous pour accéder au SAV</h2>
          <p className="text-sm text-gray-400 mt-2">Vos demandes restent associées à votre compte.</p>
          <Button as={Link} href="/connexion" className="mt-5">Se connecter</Button>
        </section>
      ) : (
        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-6 lg:gap-8 items-start">
          <section className="card p-5 sm:p-6">
            <div className="flex items-start gap-3 pb-5 border-b border-white/5">
              <span className="w-9 h-9 rounded-lg bg-zavano-600/15 text-zavano-400 flex items-center justify-center shrink-0">
                <MessageSquareText className="w-4 h-4" />
              </span>
              <div>
                <h2 className="font-semibold">Nouvelle demande</h2>
                <p className="text-xs text-gray-500 mt-1">Décrivez votre problème pour que l’équipe puisse vous aider.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 pt-5">
              <label className="block text-sm text-gray-300 space-y-2">
                Sujet
                <select
                  name="subject"
                  value={form.subject}
                  onChange={updateForm}
                  className="w-full bg-dark-900 border border-purple-900/40 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-zavano-500"
                >
                  {subjects.map((subject) => <option key={subject}>{subject}</option>)}
                </select>
              </label>
              <label className="block text-sm text-gray-300 space-y-2">
                Référence de commande <span className="text-gray-500">(facultatif)</span>
                <Input
                  name="orderReference"
                  value={form.orderReference}
                  onChange={updateForm}
                  maxLength={80}
                  placeholder="Ex. ZV-123456"
                />
              </label>
              <label className="block text-sm text-gray-300 space-y-2">
                Votre message
                <textarea
                  name="message"
                  value={form.message}
                  onChange={updateForm}
                  required
                  minLength={10}
                  maxLength={3000}
                  rows={6}
                  placeholder="Décrivez votre demande…"
                  className="w-full resize-y bg-dark-900 border border-purple-900/40 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-zavano-500"
                />
                <span className="block text-right text-xs text-gray-500">{form.message.length}/3000</span>
              </label>

              {feedback && (
                <p role="status" aria-live="polite" className={`text-sm ${feedback.type === "error" ? "text-red-400" : "text-green-400"}`}>
                  {feedback.text}
                </p>
              )}

              <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
                <Send className="w-4 h-4" />
                {submitting ? "Envoi…" : "Envoyer la demande"}
              </Button>
            </form>
          </section>

          <section aria-labelledby="ticket-history-title">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div>
                <h2 id="ticket-history-title" className="font-semibold">Mes demandes</h2>
                <p className="text-xs text-gray-500 mt-1">Historique et statut de vos tickets.</p>
              </div>
              {!ticketsLoading && tickets.length > 0 && (
                <span className="text-xs text-gray-400">{tickets.length} demande{tickets.length > 1 ? "s" : ""}</span>
              )}
            </div>

            {ticketsLoading ? (
              <div className="card p-5 text-sm text-gray-400">Chargement des demandes…</div>
            ) : ticketsError ? (
              <div role="alert" className="card p-5 text-sm text-red-300">{ticketsError}</div>
            ) : tickets.length === 0 ? (
              <div className="card p-8 text-center">
                <MessageSquareText className="w-7 h-7 text-gray-500 mx-auto mb-3" />
                <h3 className="text-sm font-medium">Aucune demande pour le moment</h3>
                <p className="text-xs text-gray-500 mt-1">Vos prochains échanges avec le SAV apparaîtront ici.</p>
              </div>
            ) : (
              <ul className="space-y-3">
                {tickets.map((ticket) => {
                  const status = statusLabels[ticket.status] || statusLabels.open;
                  return (
                    <li key={ticket._id} className="card p-4 sm:p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[11px] text-gray-500">Ticket #{String(ticket._id).slice(-6).toUpperCase()}</p>
                          <h3 className="font-medium text-sm mt-1">{ticket.subject}</h3>
                          <p className="text-xs text-gray-500 mt-1">{formatDate(ticket.createdAt)}</p>
                        </div>
                        <span className={`inline-flex items-center gap-1.5 shrink-0 rounded-full px-2.5 py-1 text-[11px] ${status.className}`}>
                          {ticket.status === "resolved" ? <CheckCircle className="w-3.5 h-3.5" /> : <Clock3 className="w-3.5 h-3.5" />}
                          {status.label}
                        </span>
                      </div>
                      {ticket.orderReference && <p className="text-xs text-gray-400 mt-3">Commande : {ticket.orderReference}</p>}
                      <p className="text-sm text-gray-300 mt-3 whitespace-pre-wrap break-words">{ticket.message}</p>
                      {ticket.adminResponse && (
                        <div className="mt-4 border-l-2 border-zavano-500 pl-3">
                          <p className="text-xs text-zavano-300 font-medium">Réponse du SAV</p>
                          <p className="text-sm text-gray-300 mt-1 whitespace-pre-wrap">{ticket.adminResponse}</p>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      )}
    </div>
  );
}