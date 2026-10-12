"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import {
  Package, Truck, CheckCircle, Wallet, Star, MapPin, Heart,
  CreditCard, MessageSquare, Gift, Settings, LogOut, ChevronRight,
  Download, RefreshCw, Phone
} from "lucide-react";

const stats = [
  { label: "Commandes totales", value: "24", sub: "+4 ce mois-ci", icon: Package, color: "text-zavano-400" },
  { label: "En cours", value: "3", sub: "Voir le suivi →", icon: Truck, color: "text-blue-400", href: "/suivi" },
  { label: "Livrées", value: "19", sub: "Voir l'historique →", icon: CheckCircle, color: "text-green-400" },
  { label: "Montant total dépensé", value: "1 245 500 FCFA", sub: "+12.5% ce mois-ci", icon: Wallet, color: "text-yellow-400" },
  { label: "Z-Points", value: "2 350", sub: "À utiliser sur vos prochaines commandes", icon: Star, color: "text-zavano-400" },
];

const recentOrders = [
  { id: "ZV-12456", product: "Nike Air Force 1 '07", vendor: "SneakStyle", date: "14 Juin 2024", status: "En livraison", amount: 50000, items: 2, image: "👟" },
  { id: "ZV-12422", product: "Sac à dos Urban Pro", vendor: "UrbanBags", date: "10 Juin 2024", status: "Livrée", amount: 28000, items: 1, image: "🎒" },
  { id: "ZV-12401", product: "Montre LIGE Luxury", vendor: "TimePlus", date: "05 Juin 2024", status: "Livrée", amount: 35000, items: 1, image: "⌚" },
  { id: "ZV-12380", product: "Hoodie Essentials", vendor: "Mode237", date: "28 Mai 2024", status: "Annulée", amount: 22000, items: 1, image: "👕" },
  { id: "ZV-12350", product: "Adidas Ultraboost 22", vendor: "SneakStyle", date: "21 Mai 2024", status: "Livrée", amount: 40000, items: 1, image: "👟" },
];

const addresses = [
  { type: "Domicile", default: true, address: "Bastos, Rue 1754, Immeuble Kanga, Appartement 6B, Yaoundé", phone: "6 75 12 34 56" },
  { type: "Travail", default: false, address: "Centre-ville, Avenue Kennedy, Immeuble Victoria, 3ème étage, Yaoundé", phone: "6 78 90 12 34" },
  { type: "Chez un proche", default: false, address: "Odza, Cité Verte, Maison N°45, Yaoundé", phone: "6 71 23 45 67" },
];

const statusColor = {
  "En livraison": "bg-purple-600/20 text-purple-400 border-purple-600/40",
  "Livrée": "bg-green-600/20 text-green-400 border-green-600/40",
  "Annulée": "bg-red-600/20 text-red-400 border-red-600/40",
  "En préparation": "bg-yellow-600/20 text-yellow-400 border-yellow-600/40",
};

const roleLabels = {
  client: "Client",
  vendeur: "Vendeur",
  livreur: "Livreur",
  admin: "Administrateur",
};

const menuItems = [
  { icon: Package, label: "Mes commandes", href: "/compte/commandes" },
  { icon: Truck, label: "Suivi GPS de mes colis", href: "/suivi" },
  { icon: MapPin, label: "Mes adresses", href: "/compte/adresses" },
  { icon: CreditCard, label: "Mes moyens de paiement", href: "/compte/paiement" },
  { icon: Heart, label: "Mes favoris", href: "/compte/favoris" },
  { icon: Star, label: "Mes avis", href: "/compte/avis" },
  { icon: MessageSquare, label: "Mes tickets & SAV", href: "/compte/sav" },
  { icon: Gift, label: "Parrainage", href: "/compte/parrainage", highlight: "Gagnez 2 000 FCFA" },
  { icon: Settings, label: "Paramètres du compte", href: "/compte/parametres" },
];

export default function ClientDashboard() {
  const { user } = useAuth();

  return (
    <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="w-full lg:w-64 shrink-0">
          <div className="card p-5 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-zavano-600 flex items-center justify-center text-xl font-bold">
                {user?.nom?.[0]?.toUpperCase() || "U"}
              </div>
              <div>
                <h2 className="font-bold">{user?.nom || "Mon compte"}</h2>
                <p className="text-xs text-gray-400">{roleLabels[user?.role] || "Compte ZAVANO"}</p>
                <p className="text-xs text-gray-500">{user?.email || ""}</p>
              </div>
            </div>
          </div>

          <nav className="card p-2 space-y-0.5">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-300 hover:bg-dark-600 hover:text-white transition group"
              >
                <item.icon className="w-4 h-4 text-gray-500 group-hover:text-zavano-400" />
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <span className="bg-zavano-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{item.badge}</span>
                )}
                {item.highlight && (
                  <span className="text-[10px] text-zavano-400 font-medium">{item.highlight}</span>
                )}
              </Link>
            ))}
            <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-900/20 w-full transition">
              <LogOut className="w-4 h-4" />
              Se déconnecter
            </button>
          </nav>

          {/* Referral card */}
          <div className="card p-5 mt-4 bg-gradient-to-br from-zavano-900/40 to-dark-700 border-zavano-700/40">
            <div className="flex items-center gap-2 mb-2">
              <Gift className="w-5 h-5 text-zavano-400" />
              <h3 className="font-semibold text-sm">Parrainez un ami</h3>
            </div>
            <p className="text-xs text-gray-400 mb-3">Gagnez 2 000 FCFA lorsque votre ami passe sa première commande.</p>
            <button className="btn-primary w-full text-sm py-2">Parrainer maintenant</button>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 space-y-6">
          <div>
            <h1 className="text-2xl font-bold">Bonjour {user?.nom?.split(/\s+/)[0] || "vous"} 👋</h1>
            <p className="text-gray-400 text-sm">Voici un aperçu de votre activité sur ZAVANO.</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="card p-4">
                <div className="flex items-center justify-between mb-2">
                  <s.icon className={`w-5 h-5 ${s.color}`} />
                </div>
                <p className="text-xl font-bold">{s.value}</p>
                <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
                <p className="text-xs text-zavano-400 mt-1">{s.sub}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Recent orders */}
            <div className="lg:col-span-2 card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold">Mes dernières commandes</h2>
                <Link href="/compte/commandes" className="text-sm text-zavano-400 hover:text-zavano-300 flex items-center gap-1">
                  Voir toutes <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="space-y-3">
                {recentOrders.map((o) => (
                  <div key={o.id} className="flex items-center gap-4 p-3 rounded-xl bg-dark-800/50 hover:bg-dark-600/50 transition">
                    <div className="w-12 h-12 rounded-lg bg-dark-600 flex items-center justify-center text-2xl shrink-0">
                      {o.image}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">{o.id}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full border ${statusColor[o.status]}`}>{o.status}</span>
                      </div>
                      <p className="font-medium text-sm truncate">{o.product}</p>
                      <p className="text-xs text-gray-500">{o.vendor} · {o.date} · {o.items} article{o.items > 1 ? "s" : ""}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-semibold text-sm">{o.amount.toLocaleString("fr-FR")} FCFA</p>
                      {o.status === "En livraison" && (
                        <Link href="/suivi" className="text-xs text-zavano-400 hover:underline">Suivre →</Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Live tracking card */}
            <div className="card p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-semibold text-sm">Suivi de ma commande en cours</h2>
                <span className="text-xs text-gray-500">ZV-12456</span>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <img src="https://i.pravatar.cc/150?u=daniel" alt="Livreur" className="w-10 h-10 rounded-full" />
                <div>
                  <p className="text-sm font-medium">Livreur : Daniel O.</p>
                  <div className="flex items-center gap-1 text-xs text-yellow-400">
                    <Star className="w-3 h-3 fill-current" /> 4.9 (128)
                  </div>
                </div>
                <span className="ml-auto bg-purple-600 text-white text-xs px-2.5 py-1 rounded-full">En livraison</span>
              </div>
              <div className="bg-dark-800 rounded-xl h-40 flex items-center justify-center mb-3 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-zavano-900/30 to-transparent" />
                <div className="text-center relative z-10">
                  <Truck className="w-8 h-8 text-zavano-400 mx-auto mb-1" />
                  <p className="text-xs text-gray-400">Carte GPS en direct</p>
                  <p className="text-sm font-medium text-zavano-400 mt-1">2.4 km restants</p>
                </div>
              </div>
              <p className="text-xs text-gray-400 mb-1">Arrivée estimée</p>
              <p className="font-bold text-lg mb-3">Aujourd&apos;hui entre 16h30 - 17h00</p>
              <Link href="/suivi" className="btn-primary w-full text-sm py-2.5 flex items-center justify-center gap-2">
                <MapPin className="w-4 h-4" /> Voir sur la carte complète
              </Link>
            </div>
          </div>

          {/* Addresses + Quick actions */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold">Mes adresses</h2>
                <button className="text-sm text-zavano-400 hover:text-zavano-300">+ Ajouter</button>
              </div>
              <div className="space-y-3">
                {addresses.map((a) => (
                  <div key={a.type} className="p-3 rounded-xl bg-dark-800/50 border border-purple-900/20">
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin className="w-3.5 h-3.5 text-zavano-400" />
                      <span className="font-medium text-sm">{a.type}</span>
                      {a.default && <span className="text-[10px] bg-zavano-600/20 text-zavano-400 px-1.5 py-0.5 rounded">Par défaut</span>}
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed">{a.address}</p>
                    <p className="text-xs text-gray-500 mt-1">Tél : {a.phone}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-5">
              <h2 className="font-semibold mb-4">Actions rapides</h2>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Truck, label: "Suivre un colis", href: "/suivi" },
                  { icon: RefreshCw, label: "Commander à nouveau", href: "/catalogue" },
                  { icon: Download, label: "Télécharger une facture", href: "#" },
                  { icon: Phone, label: "Contacter le support", href: "/aide" },
                ].map((a) => (
                  <Link key={a.label} href={a.href} className="flex flex-col items-center gap-2 p-4 rounded-xl bg-dark-800/50 hover:bg-dark-600 transition text-center">
                    <a.icon className="w-5 h-5 text-zavano-400" />
                    <span className="text-xs">{a.label}</span>
                  </Link>
                ))}
              </div>

              {/* Free delivery progress */}
              <div className="mt-5 p-4 rounded-xl bg-zavano-900/20 border border-zavano-700/30">
                <p className="text-sm font-medium mb-2">Livraison gratuite !</p>
                <p className="text-xs text-gray-400 mb-2">Plus que 24 500 FCFA pour bénéficier de la livraison gratuite sur votre prochaine commande.</p>
                <div className="h-2 bg-dark-800 rounded-full overflow-hidden">
                  <div className="h-full bg-zavano-500 rounded-full" style={{ width: "25%" }} />
                </div>
                <p className="text-xs text-zavano-400 mt-1">25%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}