"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, BarChart3, Download, Plus, Settings, ShieldCheck, X } from "lucide-react";

const ADMIN = {
  clients: ["Clients", "Consultez et gérez les comptes clients.", [["Clients actifs", "3 852"], ["Nouveaux ce mois", "248"], ["Taux de retour", "4,2 %"]], ["Client", "Ville", "Commandes", "Statut"], [["Jean Paul", "Yaoundé", "24", "Actif"], ["Sarah B.", "Douala", "18", "Actif"], ["Kevin D.", "Yaoundé", "11", "Actif"]]],
  livreurs: ["Livreurs", "Suivez la disponibilité et les performances des livreurs.", [["Livreurs actifs", "32"], ["Courses aujourd'hui", "86"], ["En ligne", "18"]], ["Livreur", "Zone", "Courses", "Disponibilité"], [["Daniel O.", "Yaoundé", "128", "En ligne"], ["Marcel N.", "Douala", "94", "En ligne"], ["Paul K.", "Yaoundé", "76", "Hors ligne"]]],
  produits: ["Produits", "Modérez les produits publiés sur la marketplace.", [["Produits publiés", "1 248"], ["En attente", "24"], ["Ruptures", "37"]], ["Produit", "Vendeur", "Prix", "Statut"], [["Nike Air Force 1", "SneakStyle", "50 000 FCFA", "Publié"], ["Sac Urban Pro", "UrbanBags", "28 000 FCFA", "Publié"], ["Montre LIGE", "TimePlus", "35 000 FCFA", "À vérifier"]]],
  finances: ["Finances", "Analysez les revenus, commissions et paiements.", [["Chiffre d'affaires", "25 650 000 FCFA"], ["Commissions", "3 847 500 FCFA"], ["À verser", "1 240 000 FCFA"]], ["Période", "Commandes", "Volume", "Statut"], [["Cette semaine", "184", "4 820 000 FCFA", "En cours"], ["Ce mois", "1 245", "25 650 000 FCFA", "En cours"], ["Mois dernier", "1 086", "21 620 000 FCFA", "Clôturé"]]],
  carte: ["Carte en direct", "Visualisez les livraisons actuellement en cours.", [["Courses actives", "18"], ["Livreurs en ligne", "18"], ["Livraisons à l'heure", "94 %"]], ["Course", "Livreur", "Zone", "Statut"], [["ZV-12456", "Daniel O.", "Bastos", "En livraison"], ["ZV-12452", "Marcel N.", "Bonamoussadi", "En livraison"], ["ZV-12449", "Paul K.", "Mvan", "À proximité"]]],
  litiges: ["Litiges & SAV", "Traitez les demandes sensibles et les réclamations.", [["Tickets ouverts", "7"], ["À traiter aujourd'hui", "3"], ["Résolution moyenne", "18 h"]], ["Référence", "Client", "Sujet", "Priorité"], [["LTG-0012", "Sarah B.", "Article non reçu", "Haute"], ["LTG-0011", "Kevin D.", "Remboursement", "Normale"], ["LTG-0010", "Marie L.", "Produit différent", "Normale"]]],
  promotions: ["Promotions", "Créez et suivez les campagnes commerciales.", [["Campagnes actives", "4"], ["Utilisations", "286"], ["Réduction moyenne", "12 %"]], ["Campagne", "Code", "Utilisations", "Statut"], [["Rentrée 2026", "RENTREE26", "148", "Active"], ["Livraison offerte", "LIVRAISON", "92", "Active"], ["Bienvenue", "WELCOME", "46", "Active"]]],
  rapports: ["Rapports & statistiques", "Suivez les indicateurs clés de la marketplace.", [["Visites", "48 520"], ["Conversion", "3,8 %"], ["Panier moyen", "34 600 FCFA"]], ["Indicateur", "Cette période", "Période précédente", "Évolution"], [["Commandes", "1 245", "1 086", "+14,6 %"], ["Chiffre d'affaires", "25,6 M FCFA", "21,6 M FCFA", "+18,6 %"], ["Nouveaux clients", "248", "205", "+20,9 %"]]],
  messages: ["Messages", "Centralisez les échanges avec les clients et vendeurs.", [["Non lus", "12"], ["Conversations", "86"], ["Réponse moyenne", "12 min"]], ["Conversation", "Dernier message", "Date", "Statut"], [["Sarah B.", "Merci pour votre aide", "Aujourd'hui", "Non lu"], ["SneakStyle", "Produit validé", "Hier", "Lu"], ["Daniel O.", "Course terminée", "Hier", "Lu"]]],
  parametres: ["Paramètres", "Configurez les préférences de votre espace administrateur.", [["Profil", "Sécurisé"], ["Notifications", "Activées"], ["Sessions actives", "2"]], ["Paramètre", "Valeur", "Dernière modification", "Action"], [["Notifications email", "Activées", "Aujourd'hui", "Modifier"], ["Authentification", "JWT sécurisé", "01/10/2026", "Gérer"], ["Fuseau horaire", "Africa/Douala", "01/10/2026", "Modifier"]]],
  users: ["Utilisateurs & accès", "Gérez les rôles et autorisations des équipes.", [["Utilisateurs", "42"], ["Administrateurs", "3"], ["Invitations en attente", "2"]], ["Utilisateur", "Rôle", "Dernière connexion", "Statut"], [["Junior Man", "Administrateur", "Aujourd'hui", "Actif"], ["Aline T.", "Support", "Hier", "Actif"], ["Marc D.", "Modérateur", "30/09/2026", "Invitation"]]],
};

const SELLER = {
  stock: ["Stock", "Surveillez les quantités disponibles de vos produits.", [["Références", "48"], ["Stock faible", "6"], ["Ruptures", "2"]], ["Produit", "Catégorie", "Stock", "État"], [["Nike Air Force 1", "Sneakers", "24", "Disponible"], ["Adidas Ultraboost 22", "Sneakers", "4", "Stock faible"], ["Sac Urban Pro", "Sacs", "0", "Rupture"]]],
  finances: ["Finances", "Consultez vos ventes, commissions et versements.", [["Ventes du mois", "2 560 000 FCFA"], ["Commission", "384 000 FCFA"], ["Solde à recevoir", "2 176 000 FCFA"]], ["Période", "Ventes", "Commission", "Versement"], [["Cette semaine", "680 000 FCFA", "102 000 FCFA", "En attente"], ["Ce mois", "2 560 000 FCFA", "384 000 FCFA", "Programmé"], ["Mois dernier", "2 154 000 FCFA", "323 100 FCFA", "Versé"]]],
  messages: ["Messages", "Répondez aux questions de vos clients.", [["Non lus", "12"], ["Conversations", "28"], ["Temps de réponse", "18 min"]], ["Client", "Sujet", "Dernier message", "Statut"], [["Sarah B.", "Taille disponible ?", "Aujourd'hui", "Non lu"], ["Jean Paul", "Suivi commande", "Hier", "Lu"], ["Kevin D.", "Retour produit", "Hier", "Lu"]]],
  promotions: ["Promotions", "Mettez vos produits en avant et augmentez vos ventes.", [["Campagnes actives", "2"], ["Ventes générées", "86"], ["Taux de conversion", "6,4 %"]], ["Campagne", "Produits", "Ventes", "Statut"], [["Sneakers été", "12", "54", "Active"], ["Offre fidélité", "8", "32", "Active"], ["Black Friday", "0", "0", "Brouillon"]]],
  stats: ["Statistiques", "Mesurez la performance de votre boutique.", [["Vues produits", "12 480"], ["Commandes", "128"], ["Note moyenne", "4,8 / 5"]], ["Indicateur", "Ce mois", "Mois dernier", "Évolution"], [["Vues", "12 480", "10 240", "+21,9 %"], ["Ajouts au panier", "682", "544", "+25,4 %"], ["Commandes", "128", "105", "+21,9 %"]]],
  litiges: ["Retours & litiges", "Suivez les retours et résolvez les demandes clients.", [["Dossiers ouverts", "3"], ["Retours ce mois", "8"], ["Taux de résolution", "92 %"]], ["Référence", "Client", "Motif", "Statut"], [["RET-0042", "Sarah B.", "Taille incorrecte", "À traiter"], ["RET-0041", "Kevin D.", "Produit défectueux", "En cours"], ["RET-0040", "Marie L.", "Changement d'avis", "Terminé"]]],
  parametres: ["Paramètres de la boutique", "Personnalisez votre boutique et vos préférences vendeur.", [["Profil boutique", "Vérifié"], ["Notifications", "Activées"], ["Paiements", "Configurés"]], ["Paramètre", "Valeur", "Dernière modification", "Action"], [["Nom de la boutique", "SneakStyle", "01/10/2026", "Modifier"], ["Délai de préparation", "24 heures", "01/10/2026", "Modifier"], ["Notifications", "Email + SMS", "01/10/2026", "Gérer"]]],
};

export default function ComingSoonSection({ area, section }) {
  const config = (area === "administration" ? ADMIN : SELLER)[section] || [section.replace(/-/g, " "), "Gérez cette section depuis votre espace ZAVANO.", [["État", "Disponible"], ["Éléments", "0"], ["Dernière mise à jour", "Aujourd'hui"]], ["Élément", "Description", "Statut", "Action"], [["Configuration", "Section prête à être personnalisée", "Active", "Ouvrir"]]];
  const [title, description, stats, columns, rows] = config;
  const root = area === "administration" ? "/admin" : "/vendeur";
  const [actionOpen, setActionOpen] = useState(false);

  function exportData() {
    const csv = [columns, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([`\ufeff${csv}`], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${section}-export.csv`;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    window.setTimeout(() => {
      link.remove();
      URL.revokeObjectURL(url);
    }, 100);
    setActionOpen(false);
  }

  const financeHref = area === "administration" ? "/admin/paiements" : "/vendeur/commandes";

  return (
    <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><Link href={root} className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-white mb-3"><ArrowLeft className="w-4 h-4" /> Tableau de bord</Link><h1 className="text-2xl font-bold">{title}</h1><p className="text-sm text-gray-400 mt-1">{description}</p></div>
        <button type="button" onClick={() => setActionOpen(true)} className="btn-primary inline-flex items-center gap-2"><Plus className="w-4 h-4" /> Nouvelle action</button>
      </div>
      {actionOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 px-4" role="dialog" aria-modal="true" aria-labelledby="new-action-title">
          <div className="w-full max-w-md rounded-2xl border border-purple-900/40 bg-dark-800 p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <div><h2 id="new-action-title" className="font-semibold">Nouvelle action</h2><p className="text-xs text-gray-400 mt-1">Gérez rapidement cette section.</p></div>
              <button type="button" onClick={() => setActionOpen(false)} className="p-2 text-gray-400 hover:text-white" aria-label="Fermer"><X className="w-4 h-4" /></button>
            </div>
            <div className="space-y-2">
              <Link href={financeHref} onClick={() => setActionOpen(false)} className="flex items-center gap-3 rounded-xl bg-dark-700 px-4 py-3 text-sm hover:bg-dark-600"><BarChart3 className="w-4 h-4 text-zavano-400" /> Voir les paiements et transactions</Link>
              <button type="button" onClick={exportData} className="w-full flex items-center gap-3 rounded-xl bg-dark-700 px-4 py-3 text-sm text-left hover:bg-dark-600"><Download className="w-4 h-4 text-zavano-400" /> Exporter les données en CSV</button>
              <button type="button" onClick={() => window.location.reload()} className="w-full flex items-center gap-3 rounded-xl bg-dark-700 px-4 py-3 text-sm text-left hover:bg-dark-600"><Plus className="w-4 h-4 text-zavano-400" /> Actualiser les données</button>
            </div>
          </div>
        </div>
      )}
      <div className="grid sm:grid-cols-3 gap-4">{stats.map(([label, value]) => <div key={label} className="card p-4"><p className="text-xs text-gray-500">{label}</p><p className="text-xl font-bold mt-1 text-zavano-300">{value}</p></div>)}</div>
      <div className="grid lg:grid-cols-[1fr_280px] gap-6">
        <div className="card p-5 overflow-x-auto"><div className="flex items-center justify-between mb-4"><h2 className="font-semibold">Vue d&apos;ensemble</h2><button className="text-sm text-zavano-400 inline-flex items-center gap-1"><Download className="w-4 h-4" /> Exporter</button></div><table className="w-full text-sm"><thead><tr className="text-left text-xs text-gray-500 border-b border-white/10">{columns.map((column) => <th key={column} className="py-3 px-3 font-medium">{column}</th>)}</tr></thead><tbody>{rows.map((row, index) => <tr key={index} className="border-b border-white/5 last:border-0 hover:bg-white/5">{row.map((cell, cellIndex) => <td key={cellIndex} className={`py-3 px-3 ${cellIndex === row.length - 1 ? "text-zavano-300" : "text-gray-300"}`}>{cell}</td>)}</tr>)}</tbody></table></div>
        <aside className="card p-5 space-y-4"><h2 className="font-semibold">Actions rapides</h2><Link href={`${root}/parametres`} className="flex items-center gap-3 p-3 rounded-xl bg-dark-800 hover:bg-dark-600"><Settings className="w-4 h-4 text-zavano-400" /><span className="text-sm">Paramètres</span></Link><Link href={area === "administration" ? "/admin/logs" : "/vendeur/commandes"} className="flex items-center gap-3 p-3 rounded-xl bg-dark-800 hover:bg-dark-600"><BarChart3 className="w-4 h-4 text-zavano-400" /><span className="text-sm">Voir l&apos;activité</span></Link><div className="p-4 rounded-xl bg-zavano-900/20 border border-zavano-700/30"><ShieldCheck className="w-5 h-5 text-zavano-400 mb-2" /><p className="text-sm font-medium">Espace sécurisé</p><p className="text-xs text-gray-400 mt-1">Données réservées aux utilisateurs autorisés.</p></div></aside>
      </div>
    </div>
  );
}
