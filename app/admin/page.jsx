"use client";

import Link from "next/link";
import {
  LayoutDashboard, ShoppingBag, Users, Store, Truck, Package,
  Wallet, Map, AlertTriangle, Tag, BarChart3, MessageSquare,
  Settings, UserCog, FileText, LogOut, TrendingUp, TrendingDown,
  CheckCircle, Clock, Bell
} from "lucide-react";

const stats = [
  { label: "Chiffre d'affaires (Total)", value: "25 650 000 FCFA", change: "+18.6%", positive: true, icon: Wallet },
  { label: "Commandes totales", value: "1 245", change: "+15.2%", positive: true, icon: ShoppingBag },
  { label: "Clients actifs", value: "3 852", change: "+12.8%", positive: true, icon: Users },
  { label: "Vendeurs actifs", value: "152", change: "+9.7%", positive: true, icon: Store },
];

const recentOrders = [
  { id: "ZV-12456", client: "Jean Paul", vendor: "SneakStyle", amount: 50000, status: "En livraison", date: "15 Mai 2024" },
  { id: "ZV-12455", client: "Sarah B.", vendor: "UrbanShoes", amount: 28000, status: "En préparation", date: "15 Mai 2024" },
  { id: "ZV-12454", client: "Kevin D.", vendor: "Mode237", amount: 35000, status: "Livrée", date: "14 Mai 2024" },
  { id: "ZV-12453", client: "Marie L.", vendor: "Chic&Co", amount: 22000, status: "Livrée", date: "14 Mai 2024" },
  { id: "ZV-12452", client: "David K.", vendor: "TimePlus", amount: 40000, status: "En livraison", date: "14 Mai 2024" },
];

const topVendors = [
  { name: "SneakStyle", sales: 215, revenue: "4 250 000", rating: 4.8 },
  { name: "UrbanShoes", sales: 189, revenue: "3 950 000", rating: 4.7 },
  { name: "Mode237", sales: 156, revenue: "3 120 000", rating: 4.6 },
  { name: "Chic&Co", sales: 132, revenue: "2 710 000", rating: 4.5 },
  { name: "TimePlus", sales: 98, revenue: "1 980 000", rating: 4.4 },
];

const activities = [
  { text: "Nouvelle commande ZV-12456", time: "il y a 2 minutes", type: "order" },
  { text: "Livreur Daniel O. a accepté la course", time: "il y a 5 minutes", type: "delivery" },
  { text: "Paiement de 45 000 FCFA reçu (OM)", time: "il y a 10 minutes", type: "payment" },
  { text: "Nouveau vendeur SneakKing inscrit", time: "il y a 15 minutes", type: "vendor" },
  { text: "Litige #LTG-0012 créé par Sarah B.", time: "il y a 20 minutes", type: "alert" },
];

const statusStyle = {
  "En livraison": "bg-purple-600/20 text-purple-400",
  "En préparation": "bg-yellow-600/20 text-yellow-400",
  "Livrée": "bg-green-600/20 text-green-400",
};

const menu = [
  { icon: LayoutDashboard, label: "Tableau de bord", href: "/admin", active: true },
  { icon: ShoppingBag, label: "Commandes", href: "/admin/commandes" },
  { icon: Store, label: "Vendeurs", href: "/admin/vendeurs" },
  { icon: Users, label: "Clients", href: "/admin/clients" },
  { icon: Truck, label: "Livreurs", href: "/admin/livreurs" },
  { icon: Package, label: "Produits", href: "/admin/produits" },
  { icon: Wallet, label: "Finances", href: "/admin/finances" },
  { icon: Wallet, label: "Paiements & Séquestre", href: "/admin/paiements" },
  { icon: Map, label: "Carte en direct", href: "/admin/carte" },
  { icon: AlertTriangle, label: "Litiges & SAV", href: "/admin/litiges", badge: 7 },
  { icon: Tag, label: "Promotions", href: "/admin/promotions" },
  { icon: BarChart3, label: "Rapports & Statistiques", href: "/admin/rapports" },
  { icon: MessageSquare, label: "Messages", href: "/admin/messages" },
  { icon: Settings, label: "Paramètres", href: "/admin/parametres" },
  { icon: UserCog, label: "Utilisateurs & Accès", href: "/admin/users" },
  { icon: FileText, label: "Journal d'activités", href: "/admin/logs" },
];

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-dark-900">
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col w-64 bg-dark-800 border-r border-purple-900/30 min-h-screen sticky top-0">
          <div className="p-5 border-b border-purple-900/30">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-zavano-600 rounded-xl flex items-center justify-center font-bold">Z</div>
              <div>
                <span className="font-bold">ZAVANO</span>
                <p className="text-[10px] text-gray-500">ADMINISTRATEUR</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
            {menu.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition ${
                  item.active ? "bg-zavano-600 text-white" : "text-gray-400 hover:bg-dark-700 hover:text-white"
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span className="flex-1 truncate">{item.label}</span>
                {item.badge && (
                  <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{item.badge}</span>
                )}
              </Link>
            ))}
          </nav>

          <div className="p-4 border-t border-purple-900/30">
            <div className="flex items-center gap-3 mb-3">
              <img src="https://i.pravatar.cc/150?u=admin" alt="Admin" className="w-9 h-9 rounded-full" />
              <div>
                <p className="text-sm font-medium">Junior Man</p>
                <p className="text-[10px] text-green-400">● En ligne</p>
              </div>
            </div>
            <button className="flex items-center gap-2 text-sm text-red-400 w-full">
              <LogOut className="w-4 h-4" /> Déconnexion
            </button>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1 p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">Tableau de bord 👋</h1>
              <p className="text-sm text-gray-400">Vue d&apos;ensemble de votre marketplace ZAVANO</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-sm text-gray-400 bg-dark-700 px-3 py-1.5 rounded-lg flex items-center gap-2">
                <Map className="w-4 h-4 text-zavano-400" /> Yaoundé, Cameroun
              </div>
              <button className="relative p-2 bg-dark-700 rounded-lg">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="card p-5">
                <div className="flex items-center justify-between mb-3">
                  <s.icon className="w-5 h-5 text-zavano-400" />
                  <span className={`text-xs font-medium flex items-center gap-0.5 ${s.positive ? "text-green-400" : "text-red-400"}`}>
                    {s.positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {s.change}
                  </span>
                </div>
                <p className="text-xl font-bold">{s.value}</p>
                <p className="text-xs text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Escrow + Gains */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="card p-5 flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Portefeuille séquestre</p>
                <p className="text-2xl font-bold text-zavano-400">3 250 000 FCFA</p>
                <p className="text-xs text-gray-500">En attente de versement</p>
              </div>
              <button className="btn-primary text-sm py-2">Voir le portefeuille</button>
            </div>
            <div className="card p-5 flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Gains ZAVANO (ce mois)</p>
                <p className="text-2xl font-bold text-green-400">5 125 000 FCFA</p>
                <p className="text-xs text-gray-500">10% produits + 20% livraisons · +16.4%</p>
              </div>
              <div className="w-16 h-16 rounded-full bg-green-600/20 flex items-center justify-center">
                <TrendingUp className="w-7 h-7 text-green-400" />
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Live map placeholder */}
            <div className="lg:col-span-2 card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold">Carte en direct – Livreurs</h2>
                <div className="flex gap-3 text-xs">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500" /> Disponible (68)</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-500" /> En livraison (132)</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-gray-500" /> Hors ligne (24)</span>
                </div>
              </div>
              <div className="h-64 bg-dark-800 rounded-xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(139,92,246,0.15),transparent_50%)]" />
                <div className="text-center relative z-10">
                  <Map className="w-10 h-10 text-zavano-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-400">Carte live des livreurs – Yaoundé</p>
                  <p className="text-xs text-gray-500 mt-1">Intégration Mapbox / Google Maps</p>
                </div>
                {/* Simulated markers */}
                <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-green-500 rounded-full shadow-lg animate-pulse" />
                <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-purple-500 rounded-full shadow-lg animate-pulse" />
                <div className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-green-500 rounded-full shadow-lg" />
                <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-purple-500 rounded-full shadow-lg animate-pulse" />
              </div>
            </div>

            {/* Orders overview pie */}
            <div className="card p-5">
              <h2 className="font-semibold mb-4">Commandes – Aperçu</h2>
              <div className="flex items-center justify-center mb-4">
                <div className="relative w-36 h-36">
                  <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="#1a1a2e" strokeWidth="3.5" />
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="#22c55e" strokeWidth="3.5" strokeDasharray="58.8 41.2" strokeLinecap="round" />
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="#8b5cf6" strokeWidth="3.5" strokeDasharray="25.1 74.9" strokeDashoffset="-58.8" strokeLinecap="round" />
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="#eab308" strokeWidth="3.5" strokeDasharray="12.5 87.5" strokeDashoffset="-83.9" strokeLinecap="round" />
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="#ef4444" strokeWidth="3.5" strokeDasharray="3.6 96.4" strokeDashoffset="-96.4" strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold">1 245</span>
                    <span className="text-[10px] text-gray-500">Total</span>
                  </div>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-green-500" /> Livrées</span><span>732 (58.8%)</span></div>
                <div className="flex justify-between"><span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-purple-500" /> En livraison</span><span>312 (25.1%)</span></div>
                <div className="flex justify-between"><span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-yellow-500" /> En préparation</span><span>156 (12.5%)</span></div>
                <div className="flex justify-between"><span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-red-500" /> Annulées</span><span>45 (3.6%)</span></div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Recent orders table */}
            <div className="lg:col-span-2 card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold">Commandes récentes</h2>
                <Link href="/admin/commandes" className="text-sm text-zavano-400">Voir toutes</Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-gray-500 text-xs border-b border-purple-900/30">
                      <th className="pb-2">N° COMMANDE</th>
                      <th className="pb-2">CLIENT</th>
                      <th className="pb-2">VENDEUR</th>
                      <th className="pb-2">MONTANT</th>
                      <th className="pb-2">STATUT</th>
                      <th className="pb-2">DATE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((o) => (
                      <tr key={o.id} className="border-b border-purple-900/10">
                        <td className="py-2.5 text-zavano-400 font-medium">{o.id}</td>
                        <td className="py-2.5">{o.client}</td>
                        <td className="py-2.5">{o.vendor}</td>
                        <td className="py-2.5">{o.amount.toLocaleString("fr-FR")} FCFA</td>
                        <td className="py-2.5">
                          <span className={`text-xs px-2 py-0.5 rounded-full ${statusStyle[o.status]}`}>{o.status}</span>
                        </td>
                        <td className="py-2.5 text-gray-500">{o.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Top vendors + Activity */}
            <div className="space-y-6">
              <div className="card p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-sm">Top vendeurs</h2>
                  <Link href="/admin/vendeurs" className="text-xs text-zavano-400">Voir tous</Link>
                </div>
                <div className="space-y-3">
                  {topVendors.map((v, i) => (
                    <div key={v.name} className="flex items-center gap-3">
                      <span className="text-xs text-gray-500 w-4">{i + 1}</span>
                      <div className="w-8 h-8 rounded-full bg-zavano-600/20 flex items-center justify-center text-xs font-bold text-zavano-400">
                        {v.name[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{v.name}</p>
                        <p className="text-xs text-gray-500">{v.sales} ventes · ★ {v.rating}</p>
                      </div>
                      <span className="text-xs font-medium">{v.revenue}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-sm">Activités récentes</h2>
                  <Link href="/admin/logs" className="text-xs text-zavano-400">Voir tout</Link>
                </div>
                <div className="space-y-3">
                  {activities.map((a, i) => (
                    <div key={i} className="flex gap-3 text-sm">
                      <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                        a.type === "alert" ? "bg-red-500" :
                        a.type === "order" ? "bg-zavano-500" :
                        a.type === "payment" ? "bg-green-500" : "bg-blue-500"
                      }`} />
                      <div>
                        <p className="text-gray-300 leading-tight">{a.text}</p>
                        <p className="text-xs text-gray-500">{a.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom KPIs */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { label: "Total produits", value: "3 245", change: "+12.5%", icon: Package },
              { label: "Stock faible", value: "87", change: "Voir la liste", icon: AlertTriangle, warn: true },
              { label: "Avis clients", value: "1 258", change: "4.6 / 5", icon: CheckCircle },
              { label: "Taux de retour", value: "2.3%", change: "-0.5%", icon: TrendingDown },
              { label: "Délai moyen livraison", value: "24h 35m", change: "-2h 10m", icon: Clock },
              { label: "Comm. moyenne vendeur", value: "10%", change: "Standard", icon: Wallet },
            ].map((k) => (
              <div key={k.label} className="card p-4">
                <k.icon className={`w-4 h-4 mb-2 ${k.warn ? "text-yellow-400" : "text-zavano-400"}`} />
                <p className="text-lg font-bold">{k.value}</p>
                <p className="text-xs text-gray-500">{k.label}</p>
                <p className={`text-xs mt-0.5 ${k.warn ? "text-yellow-400" : "text-green-400"}`}>{k.change}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
