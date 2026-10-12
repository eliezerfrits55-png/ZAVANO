"use client";

import Link from "next/link";
import {
  Package, ShoppingBag, TrendingUp, Star, MessageSquare, Box,
  BarChart3, Settings, LogOut, Plus, Eye, Wallet, ChevronRight,
  CheckCircle, Clock, Truck, AlertCircle
} from "lucide-react";

const stats = [
  { label: "Ventes totales", value: "2 560 000 FCFA", change: "+18.6% par rapport au mois dernier", icon: Wallet, positive: true },
  { label: "Commandes", value: "128", change: "+22 nouvelles commandes", icon: ShoppingBag, positive: true },
  { label: "Produits vendus", value: "312", change: "+16.4% par rapport au mois dernier", icon: Box, positive: true },
  { label: "Note moyenne", value: "4.8 / 5", change: "Basé sur 215 avis clients", icon: Star, positive: true },
  { label: "Taux de réponse", value: "98%", change: "Excellent !", icon: MessageSquare, positive: true },
];

const recentOrders = [
  { id: "ZV-12456", client: "Jean Paul", product: "Nike Air Force 1 '07", amount: 25000, status: "En préparation", date: "14 Juin 2024" },
  { id: "ZV-12455", client: "Sarah B.", product: "Adidas Ultraboost 22", amount: 40000, status: "Nouvelle", date: "14 Juin 2024" },
  { id: "ZV-12454", client: "Kevin D.", product: "New Balance 530", amount: 30000, status: "Prête", date: "13 Juin 2024" },
  { id: "ZV-12453", client: "Marie L.", product: "Puma RS-X Reinvent", amount: 28000, status: "Livrée", date: "13 Juin 2024" },
  { id: "ZV-12452", client: "David K.", product: "Mocassin Cuir Premium", amount: 22000, status: "Livrée", date: "12 Juin 2024" },
];

const topProducts = [
  { rank: 1, name: "Nike Air Force 1 '07", sales: 125, revenue: 25000, image: "👟" },
  { rank: 2, name: "Adidas Ultraboost 22", sales: 98, revenue: 40000, image: "👟" },
  { rank: 3, name: "New Balance 530", sales: 87, revenue: 30000, image: "👟" },
  { rank: 4, name: "Puma RS-X Reinvent", sales: 65, revenue: 28000, image: "👟" },
  { rank: 5, name: "Mocassin Cuir Premium", sales: 54, revenue: 22000, image: "👞" },
];

const statusStyle = {
  "Nouvelle": "bg-blue-600/20 text-blue-400",
  "En préparation": "bg-yellow-600/20 text-yellow-400",
  "Prête": "bg-purple-600/20 text-purple-400",
  "Livrée": "bg-green-600/20 text-green-400",
};

const menu = [
  { icon: BarChart3, label: "Tableau de bord", href: "/vendeur", active: true },
  { icon: Box, label: "Produits", href: "/vendeur/produits" },
  { icon: ShoppingBag, label: "Commandes", href: "/vendeur/commandes", badge: 24 },
  { icon: Package, label: "Stock", href: "/vendeur/stock" },
  { icon: Wallet, label: "Finances", href: "/vendeur/finances" },
  { icon: MessageSquare, label: "Messages", href: "/vendeur/messages", badge: 12 },
  { icon: Star, label: "Avis clients", href: "/vendeur/avis" },
  { icon: TrendingUp, label: "Promotions", href: "/vendeur/promotions" },
  { icon: BarChart3, label: "Statistiques", href: "/vendeur/stats" },
  { icon: AlertCircle, label: "Retours & Litiges", href: "/vendeur/litiges" },
  { icon: Settings, label: "Paramètres", href: "/vendeur/parametres" },
];

export default function SellerDashboard() {
  return (
    <div className="min-h-screen bg-dark-900">
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col w-64 bg-dark-800 border-r border-purple-900/30 min-h-screen sticky top-0">
          <div className="p-5 border-b border-purple-900/30">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-zavano-600 flex items-center justify-center font-bold text-lg">S</div>
              <div>
                <h2 className="font-bold text-sm">SneakStyle</h2>
                <div className="flex items-center gap-1 text-xs text-green-400">
                  <CheckCircle className="w-3 h-3" /> Vendeur vérifié
                </div>
                <div className="flex items-center gap-1 text-xs text-yellow-400">
                  <Star className="w-3 h-3 fill-current" /> 4.8 (215 avis)
                </div>
              </div>
            </div>
            <Link href="/boutique/sneakstyle" className="mt-3 text-xs text-zavano-400 hover:underline flex items-center gap-1">
              <Eye className="w-3 h-3" /> Voir ma boutique
            </Link>
          </div>

          <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
            {menu.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition ${
                  item.active
                    ? "bg-zavano-600 text-white"
                    : "text-gray-400 hover:bg-dark-700 hover:text-white"
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <span className="bg-zavano-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{item.badge}</span>
                )}
              </Link>
            ))}
          </nav>

          <div className="p-4 border-t border-purple-900/30">
            <div className="bg-gradient-to-r from-zavano-900/50 to-purple-900/30 rounded-xl p-4 mb-3 border border-zavano-700/30">
              <p className="text-xs font-semibold mb-1">Passez à Vendeur Premium</p>
              <p className="text-[10px] text-gray-400 mb-2">Plus de visibilité, moins de frais</p>
              <button className="w-full bg-zavano-600 hover:bg-zavano-500 text-white text-xs font-medium py-1.5 rounded-lg transition">
                Découvrir les avantages
              </button>
            </div>
            <button className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300 w-full px-2">
              <LogOut className="w-4 h-4" /> Se déconnecter
            </button>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1 p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">Tableau de bord</h1>
              <p className="text-sm text-gray-400">Bienvenue SneakStyle, voici un aperçu de vos performances.</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-400 bg-dark-700 px-3 py-1.5 rounded-lg">
              <Clock className="w-4 h-4" />
              15 Mai 2024 – 14 Juin 2024
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="card p-4">
                <div className="flex items-center justify-between mb-2">
                  <s.icon className="w-5 h-5 text-zavano-400" />
                </div>
                <p className="text-lg font-bold leading-tight">{s.value}</p>
                <p className="text-xs text-gray-500 mt-1">{s.label}</p>
                <p className={`text-xs mt-1 ${s.positive ? "text-green-400" : "text-red-400"}`}>{s.change}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Chart placeholder */}
            <div className="lg:col-span-2 card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold">Graphique des ventes</h2>
                <select className="bg-dark-800 border border-purple-900/40 rounded-lg px-3 py-1 text-sm">
                  <option>Ce mois</option>
                  <option>3 derniers mois</option>
                </select>
              </div>
              <div className="h-56 bg-dark-800/50 rounded-xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 flex items-end justify-around px-6 pb-4 gap-1">
                  {[40, 55, 45, 70, 60, 80, 75, 90, 85, 95, 88, 100].map((h, i) => (
                    <div key={i} className="flex-1 bg-gradient-to-t from-zavano-600 to-zavano-400 rounded-t opacity-80" style={{ height: `${h}%` }} />
                  ))}
                </div>
                <p className="relative z-10 text-xs text-gray-500 bg-dark-900/80 px-3 py-1 rounded">Ventes (FCFA) · Commandes</p>
              </div>
            </div>

            {/* Financial summary */}
            <div className="card p-5 space-y-4">
              <h2 className="font-semibold">Résumé financier</h2>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-dark-800 rounded-xl p-3">
                  <p className="text-xs text-gray-500">Solde disponible</p>
                  <p className="text-lg font-bold text-green-400">950 000 FCFA</p>
                  <p className="text-[10px] text-gray-500">Disponible pour retrait</p>
                </div>
                <div className="bg-dark-800 rounded-xl p-3">
                  <p className="text-xs text-gray-500">Solde en attente</p>
                  <p className="text-lg font-bold text-yellow-400">1 350 000 FCFA</p>
                  <p className="text-[10px] text-gray-500">En cours de validation</p>
                </div>
              </div>
              <button className="btn-primary w-full text-sm py-2.5">Retirer mes gains</button>
              <div className="space-y-2 text-sm border-t border-purple-900/30 pt-3">
                <div className="flex justify-between"><span className="text-gray-400">Ventes totales</span><span>2 560 000 FCFA</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Commission ZAVANO (10%)</span><span className="text-red-400">- 256 000 FCFA</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Frais de livraison</span><span className="text-red-400">- 410 000 FCFA</span></div>
                <div className="flex justify-between font-bold pt-2 border-t border-purple-900/30">
                  <span>Montant net</span>
                  <span className="text-zavano-400">1 894 000 FCFA</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Recent orders */}
            <div className="lg:col-span-2 card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold">Commandes récentes</h2>
                <Link href="/vendeur/commandes" className="text-sm text-zavano-400 flex items-center gap-1">
                  Voir toutes les commandes <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-gray-500 text-xs border-b border-purple-900/30">
                      <th className="pb-2 font-medium">N° COMMANDE</th>
                      <th className="pb-2 font-medium">CLIENT</th>
                      <th className="pb-2 font-medium">PRODUIT(S)</th>
                      <th className="pb-2 font-medium">MONTANT</th>
                      <th className="pb-2 font-medium">STATUT</th>
                      <th className="pb-2 font-medium">DATE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((o) => (
                      <tr key={o.id} className="border-b border-purple-900/10 hover:bg-dark-800/50">
                        <td className="py-3 text-zavano-400 font-medium">{o.id}</td>
                        <td className="py-3">{o.client}</td>
                        <td className="py-3">{o.product}</td>
                        <td className="py-3">{o.amount.toLocaleString("fr-FR")} FCFA</td>
                        <td className="py-3">
                          <span className={`text-xs px-2 py-0.5 rounded-full ${statusStyle[o.status]}`}>{o.status}</span>
                        </td>
                        <td className="py-3 text-gray-500">{o.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Top products + Shop status */}
            <div className="space-y-6">
              <div className="card p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-sm">Produits les plus vendus</h2>
                  <Link href="/vendeur/produits" className="text-xs text-zavano-400">Voir tous</Link>
                </div>
                <div className="space-y-3">
                  {topProducts.map((p) => (
                    <div key={p.rank} className="flex items-center gap-3">
                      <span className="text-xs text-gray-500 w-4">{p.rank}</span>
                      <div className="w-9 h-9 rounded-lg bg-dark-600 flex items-center justify-center text-lg">{p.image}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{p.name}</p>
                        <p className="text-xs text-gray-500">{p.sales} ventes</p>
                      </div>
                      <span className="text-xs font-medium text-zavano-400">{p.revenue.toLocaleString("fr-FR")}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card p-5">
                <h2 className="font-semibold text-sm mb-3">Statut de la boutique</h2>
                <div className="flex items-center justify-center mb-4">
                  <div className="relative w-28 h-28">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                      <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#1a1a2e" strokeWidth="3" />
                      <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#8b5cf6" strokeWidth="3" strokeDasharray="94, 100" strokeLinecap="round" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-2xl font-bold">94%</span>
                      <span className="text-[10px] text-gray-500">Performance</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-2 text-xs">
                  {[
                    { label: "Boutique vérifiée", ok: true },
                    { label: "Produits approuvés", ok: true },
                    { label: "Taux de réponse élevé", ok: true },
                    { label: "Livraisons à temps", ok: true },
                  ].map((c) => (
                    <div key={c.label} className="flex items-center gap-2">
                      <CheckCircle className={`w-3.5 h-3.5 ${c.ok ? "text-green-400" : "text-gray-600"}`} />
                      <span className="text-gray-300">{c.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Quick actions */}
          <div className="card p-5">
            <h2 className="font-semibold mb-4">Actions rapides</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { icon: Plus, label: "Ajouter un nouveau produit", href: "/vendeur/produits/nouveau" },
                { icon: Box, label: "Gérer mes produits", href: "/vendeur/produits" },
                { icon: ShoppingBag, label: "Voir mes commandes", href: "/vendeur/commandes", badge: 24 },
                { icon: Wallet, label: "Retirer mes gains", href: "/vendeur/finances" },
                { icon: TrendingUp, label: "Créer une promotion", href: "/vendeur/promotions" },
                { icon: MessageSquare, label: "Contacter le support", href: "/aide" },
              ].map((a) => (
                <Link key={a.label} href={a.href} className="flex flex-col items-center gap-2 p-4 rounded-xl bg-dark-800 hover:bg-dark-600 transition text-center relative">
                  <a.icon className="w-5 h-5 text-zavano-400" />
                  <span className="text-xs leading-tight">{a.label}</span>
                  {a.badge && (
                    <span className="absolute top-2 right-2 bg-zavano-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">{a.badge}</span>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
