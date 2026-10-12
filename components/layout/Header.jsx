"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Search, ShoppingCart, Bell, MapPin, Menu, LogOut, Package, ChevronRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

const ORDER_STATUS_LABELS = {
  en_attente: "En attente de confirmation",
  confirmee: "Commande confirmée",
  en_preparation: "En préparation",
  en_livraison: "En livraison",
  livree: "Commande livrée",
  annulee: "Commande annulée",
};

const ACTIVE_ORDER_STATUSES = new Set([
  "en_attente",
  "confirmee",
  "en_preparation",
  "en_livraison",
]);

export default function Header() {
  const { user, loading: authLoading, logout } = useAuth();
  const { count: cartCount } = useCart();
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [orders, setOrders] = useState([]);
  const [activeOrderCount, setActiveOrderCount] = useState(0);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState(false);
  const notificationsRef = useRef(null);

  useEffect(() => {
    if (authLoading || !user) {
      setOrders([]);
      setActiveOrderCount(0);
      return;
    }

    let cancelled = false;
    let timer;
    const loadOrders = () => {
      if (cancelled) return;
      setOrdersLoading(true);
      setOrdersError(false);
      fetch("/api/commandes")
        .then(async (response) => {
          if (!response.ok) throw new Error("Impossible de charger les notifications.");
          return response.json();
        })
        .then((data) => {
          if (cancelled) return;
          const commandes = Array.isArray(data.commandes) ? data.commandes : [];
          setOrders(commandes.slice(0, 5));
          setActiveOrderCount(commandes.filter((order) => ACTIVE_ORDER_STATUSES.has(order.statut)).length);
        })
        .catch(() => {
          if (!cancelled) setOrdersError(true);
        })
        .finally(() => {
          if (!cancelled) setOrdersLoading(false);
        });
    };

    // Les notifications ne doivent pas ralentir le premier affichage de chaque page.
    if (typeof window.requestIdleCallback === "function") {
      const idleId = window.requestIdleCallback(loadOrders, { timeout: 1500 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(idleId);
      };
    }
    timer = window.setTimeout(loadOrders, 900);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [authLoading, user]);

  useEffect(() => {
    if (!notificationsOpen) return;

    function closeNotifications(event) {
      if (event.type === "keydown" && event.key === "Escape") {
        setNotificationsOpen(false);
      } else if (event.type === "mousedown" && !notificationsRef.current?.contains(event.target)) {
        setNotificationsOpen(false);
      }
    }

    document.addEventListener("mousedown", closeNotifications);
    document.addEventListener("keydown", closeNotifications);
    return () => {
      document.removeEventListener("mousedown", closeNotifications);
      document.removeEventListener("keydown", closeNotifications);
    };
  }, [notificationsOpen]);

  const ordersHref = user?.role === "admin"
    ? "/admin/commandes"
    : user?.role === "vendeur"
      ? "/vendeur/commandes"
      : "/compte/commandes";

  return (
    <header className="sticky top-0 z-50 bg-dark-800/95 backdrop-blur-md border-b border-purple-900/40">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-6">
        {/* Top bar */}
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 bg-zavano-600 rounded-xl flex items-center justify-center font-bold text-lg shadow-glow">
              Z
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-lg tracking-tight">ZAVANO</span>
              <p className="text-[10px] text-gray-400 -mt-0.5 leading-none">TROUVE. COMMANDE. REÇOIS.</p>
            </div>
          </Link>

          {/* Search */}
          <div className="flex-1 max-w-xl hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Rechercher des chaussures, marques, catégories..."
                className="w-full bg-dark-900 border border-purple-900/40 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-zavano-500 transition"
              />
            </div>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden lg:flex items-center gap-1.5 text-sm text-gray-300">
              <MapPin className="w-4 h-4 text-zavano-400" />
              <span>Yaoundé</span>
            </div>

            <div className="relative" ref={notificationsRef}>
              <button
                type="button"
                onClick={() => setNotificationsOpen((open) => !open)}
                aria-label={activeOrderCount ? `Notifications, ${activeOrderCount} commande(s) en cours` : "Notifications"}
                aria-expanded={notificationsOpen}
                aria-haspopup="dialog"
                className="relative p-2 hover:bg-dark-700 rounded-lg transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zavano-400"
              >
                <Bell className="w-5 h-5 text-gray-300" />
                {activeOrderCount > 0 && (
                  <span aria-hidden="true" className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 bg-zavano-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {activeOrderCount > 9 ? "9+" : activeOrderCount}
                  </span>
                )}
              </button>

              {notificationsOpen && (
                <section
                  role="dialog"
                  aria-label="Notifications de commandes"
                  className="fixed right-4 top-16 w-[calc(100vw-2rem)] sm:absolute sm:right-0 sm:top-full sm:mt-2 sm:w-80 rounded-xl border border-white/10 bg-dark-800 shadow-2xl overflow-hidden z-[60]"
                >
                  <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                    <div>
                      <h2 className="text-sm font-semibold">Notifications</h2>
                      <p className="text-[11px] text-gray-500 mt-0.5">Mises à jour de vos commandes</p>
                    </div>
                    {activeOrderCount > 0 && (
                      <span className="text-[11px] text-zavano-300 bg-zavano-600/15 rounded-full px-2 py-1">
                        {activeOrderCount} en cours
                      </span>
                    )}
                  </div>

                  {authLoading ? (
                    <p className="px-4 py-6 text-sm text-gray-400 text-center">Chargement du compte…</p>
                  ) : !user ? (
                    <div className="px-4 py-6 text-center">
                      <Bell className="w-5 h-5 text-gray-500 mx-auto mb-2" />
                      <p className="text-sm text-gray-300">Connectez-vous pour consulter vos commandes.</p>
                      <Link href="/connexion" onClick={() => setNotificationsOpen(false)} className="inline-flex items-center gap-1 text-xs text-zavano-300 hover:text-white mt-3">
                        Se connecter <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  ) : ordersLoading ? (
                    <p className="px-4 py-6 text-sm text-gray-400 text-center">Chargement des commandes…</p>
                  ) : ordersError ? (
                    <p role="status" className="px-4 py-6 text-sm text-red-300 text-center">Les notifications ne sont pas disponibles pour le moment.</p>
                  ) : orders.length === 0 ? (
                    <div className="px-4 py-7 text-center">
                      <Package className="w-6 h-6 text-gray-500 mx-auto mb-2" />
                      <p className="text-sm text-gray-300">Aucune notification pour le moment</p>
                      <p className="text-xs text-gray-500 mt-1">Les nouvelles commandes apparaîtront ici.</p>
                    </div>
                  ) : (
                    <ul className="max-h-80 overflow-y-auto divide-y divide-white/5">
                      {orders.map((order) => (
                        <li key={order._id}>
                          <Link
                            href={ordersHref}
                            onClick={() => setNotificationsOpen(false)}
                            className="flex items-start gap-3 px-4 py-3 hover:bg-white/5 transition"
                          >
                            <span className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center ${ACTIVE_ORDER_STATUSES.has(order.statut) ? "bg-zavano-600/15 text-zavano-300" : "bg-dark-600 text-gray-400"}`}>
                              <Package className="w-4 h-4" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block text-xs font-medium text-white">Commande #{String(order._id).slice(-6).toUpperCase()}</span>
                              <span className="block text-xs text-gray-400 mt-1">{ORDER_STATUS_LABELS[order.statut] || "Statut mis à jour"}</span>
                              <span className="block text-[10px] text-gray-500 mt-1">{new Date(order.updatedAt || order.createdAt).toLocaleDateString("fr-FR")}</span>
                            </span>
                            <ChevronRight className="w-4 h-4 text-gray-500 mt-1 shrink-0" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}

                  {user && orders.length > 0 && (
                    <Link
                      href={ordersHref}
                      onClick={() => setNotificationsOpen(false)}
                      className="flex items-center justify-center gap-1 px-4 py-3 border-t border-white/10 text-xs font-medium text-zavano-300 hover:text-white hover:bg-white/5 transition"
                    >
                      Voir toutes les commandes <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </section>
              )}
            </div>

            <Link href="/panier" className="relative p-2 hover:bg-dark-700 rounded-lg transition">
              <ShoppingCart className="w-5 h-5 text-gray-300" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-zavano-600 text-white text-[10px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center min-w-[18px] h-[18px]">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-1">
                <Link
                  href={user.role === "admin" ? "/admin" : user.role === "vendeur" ? "/vendeur" : "/compte"}
                  className="flex items-center gap-2 p-1.5 hover:bg-dark-700 rounded-lg transition"
                >
                  <div className="w-8 h-8 rounded-full bg-zavano-600 flex items-center justify-center text-sm font-semibold">
                    {user.nom?.[0]?.toUpperCase() || "U"}
                  </div>
                  <span className="hidden sm:block text-sm font-medium">{user.nom}</span>
                </Link>
                <button
                  onClick={logout}
                  title="Déconnexion"
                  aria-label="Se déconnecter"
                  className="p-2 hover:bg-dark-700 rounded-lg transition text-gray-400 hover:text-white"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link href="/connexion" className="btn-primary text-sm py-2 px-4">
                Se connecter
              </Link>
            )}

            <button className="md:hidden p-2" aria-label="Ouvrir le menu">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Nav categories */}
        <nav className="hidden lg:flex items-center gap-6 h-11 text-sm border-t border-purple-900/20">
          {[
            { label: "Accueil", href: "/" },
            { label: "Chaussures", href: "/catalogue?cat=chaussures" },
            { label: "Vêtements", href: "/catalogue?cat=vetements" },
            { label: "Accessoires", href: "/catalogue?cat=accessoires" },
            { label: "Nouveautés", href: "/catalogue?cat=nouveautes" },
            { label: "Promotions", href: "/catalogue?cat=promotions", highlight: true },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`hover:text-zavano-400 transition ${item.highlight ? "text-zavano-400 font-medium" : "text-gray-300"}`}
            >
              {item.label}
            </Link>
          ))}
          <div className="ml-auto">
            <Link href="/devenir-vendeur" className="text-zavano-400 hover:text-zavano-300 font-medium transition">
              Devenir vendeur →
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
