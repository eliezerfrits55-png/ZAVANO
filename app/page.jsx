import Link from "next/link";
import { Truck, Shield, RotateCcw, Headphones, Star, ChevronRight, MapPin } from "lucide-react";

const products = [
  { id: 1, name: "Nike Air Force 1 '07", price: 25000, oldPrice: 29500, rating: 4.8, reviews: 124, discount: 15, image: "👟", category: "Sneakers Homme" },
  { id: 2, name: "Adidas Ultraboost 22", price: 40000, oldPrice: 50000, rating: 4.7, reviews: 98, discount: 20, image: "👟", category: "Sneakers Homme" },
  { id: 3, name: "New Balance 530", price: 30000, oldPrice: 33500, rating: 4.6, reviews: 76, discount: 10, image: "👟", category: "Sneakers Unisexe" },
  { id: 4, name: "Puma RS-X Reinvent", price: 28000, oldPrice: 34000, rating: 4.7, reviews: 90, discount: 18, image: "👟", category: "Sneakers Homme" },
  { id: 5, name: "Mocassin Cuir Premium", price: 22000, oldPrice: 26000, rating: 4.5, reviews: 63, discount: 15, image: "👞", category: "Chaussures Homme" },
  { id: 6, name: "Escarpin Élégance", price: 18000, oldPrice: 24000, rating: 4.6, reviews: 45, discount: 25, image: "👠", category: "Chaussures Femme" },
];

const categories = [
  { name: "Sneakers", icon: "👟" },
  { name: "Homme", icon: "👞" },
  { name: "Femme", icon: "👠" },
  { name: "Sandales", icon: "🩴" },
  { name: "Vêtements", icon: "👕" },
  { name: "Accessoires", icon: "🧢" },
  { name: "Nouveautés", icon: "✨" },
  { name: "Promotions", icon: "%" },
];

const shops = [
  { name: "SneakStyle", rating: 4.8, products: 215, city: "Yaoundé, Bastos", verified: true },
  { name: "UrbanShoes", rating: 4.7, products: 180, city: "Douala, Akwa", verified: true },
  { name: "Mode237", rating: 4.6, products: 124, city: "Yaoundé, Mván", verified: true },
  { name: "Chic&Co", rating: 4.9, products: 98, city: "Douala, Bonanjo", verified: true },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-dark-800 via-dark-900 to-purple-950/40">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-zavano-900/20 via-transparent to-transparent" />
        <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center relative">
          <div>
            <p className="text-zavano-400 font-medium text-sm mb-3 tracking-wide">N°1 DES CHAUSSURES & MODE AU CAMEROUN</p>
            <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight mb-4">
              STYLE.<br />
              <span className="text-zavano-400">CONFIANCE.</span><br />
              LIVRAISON RAPIDE.
            </h1>
            <p className="text-gray-400 text-lg mb-8 max-w-md">
              Les meilleures chaussures & articles de mode, livrés chez vous. Payez à la livraison.
            </p>
            <div className="flex flex-wrap gap-3 mb-10">
              <Link href="/catalogue" className="btn-primary px-6 py-3 text-base">
                Découvrir maintenant →
              </Link>
              <Link href="/devenir-vendeur" className="btn-secondary px-6 py-3 text-base">
                Devenir vendeur
              </Link>
            </div>
            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center gap-2 text-gray-300">
                <Truck className="w-5 h-5 text-zavano-400" />
                <span>Livraison 24h à Yaoundé & Douala</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Shield className="w-5 h-5 text-zavano-400" />
                <span>Paiement à la livraison</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <RotateCcw className="w-5 h-5 text-zavano-400" />
                <span>Retours sous 7 jours</span>
              </div>
            </div>
          </div>

          {/* Hero product visual */}
          <div className="relative flex justify-center">
            <div className="relative w-80 h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 bg-zavano-600/20 rounded-full blur-3xl" />
              <div className="relative w-full h-full rounded-full border-2 border-zavano-500/30 flex items-center justify-center bg-gradient-to-b from-zavano-900/40 to-transparent">
                <div className="text-[140px] leading-none drop-shadow-2xl">👟</div>
              </div>
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-zavano-600 rounded-2xl flex items-center justify-center text-4xl font-black shadow-glow-lg rotate-12">
                Z
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="border-t border-purple-900/30 bg-dark-800/50">
          <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-5 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { value: "+500", label: "Vendeurs vérifiés" },
              { value: "+10 000", label: "Clients satisfaits" },
              { value: "+20 000", label: "Commandes livrées" },
              { value: "98%", label: "Taux de satisfaction" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-bold text-zavano-400">{s.value}</p>
                <p className="text-sm text-gray-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Catégories populaires</h2>
          <Link href="/catalogue" className="text-sm text-zavano-400 hover:text-zavano-300 flex items-center gap-1">
            Voir tout <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={`/catalogue?cat=${cat.name.toLowerCase()}`}
              className="card flex flex-col items-center gap-2 p-4 hover:border-zavano-500/50 hover:bg-dark-600 transition group"
            >
              <span className="text-3xl group-hover:scale-110 transition">{cat.icon}</span>
              <span className="text-xs text-gray-300 text-center">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Best offers */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <span className="text-zavano-400">🔥</span> Meilleures offres
          </h2>
          <Link href="/catalogue?sort=promo" className="text-sm text-zavano-400 hover:text-zavano-300 flex items-center gap-1">
            Voir tout <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {products.map((p) => (
            <Link key={p.id} href={`/produit/${p.id}`} className="card group overflow-hidden hover:border-zavano-500/50 transition">
              <div className="relative aspect-square bg-dark-600 flex items-center justify-center text-6xl">
                {p.image}
                {p.discount && (
                  <span className="absolute top-2 left-2 bg-zavano-600 text-white text-xs font-bold px-2 py-0.5 rounded-md">
                    -{p.discount}%
                  </span>
                )}
              </div>
              <div className="p-3">
                <p className="text-xs text-gray-500 mb-0.5">{p.category}</p>
                <h3 className="font-medium text-sm leading-tight mb-1 group-hover:text-zavano-400 transition line-clamp-2">{p.name}</h3>
                <div className="flex items-center gap-1 text-xs text-yellow-400 mb-2">
                  <Star className="w-3 h-3 fill-current" />
                  <span>{p.rating}</span>
                  <span className="text-gray-500">({p.reviews})</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-bold text-zavano-400">{p.price.toLocaleString("fr-FR")} FCFA</span>
                  {p.oldPrice && (
                    <span className="text-xs text-gray-500 line-through">{p.oldPrice.toLocaleString("fr-FR")}</span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular shops */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-6 py-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Nos boutiques populaires</h2>
          <Link href="/boutiques" className="text-sm text-zavano-400 hover:text-zavano-300 flex items-center gap-1">
            Voir toutes les boutiques <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {shops.map((shop) => (
            <Link key={shop.name} href={`/boutique/${shop.name.toLowerCase()}`} className="card p-5 hover:border-zavano-500/50 transition group">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-zavano-600/20 flex items-center justify-center text-xl font-bold text-zavano-400">
                  {shop.name[0]}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-semibold group-hover:text-zavano-400 transition">{shop.name}</h3>
                    {shop.verified && (
                      <span className="text-zavano-400 text-xs">✓</span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {shop.city}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1 text-yellow-400">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>{shop.rating}</span>
                </div>
                <span className="text-gray-400">{shop.products} produits</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-dark-800/50 border-y border-purple-900/30 py-14">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-6">
          <h2 className="text-xl font-bold text-center mb-10">Comment ça marche ?</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: "01", title: "Choisis ton article", desc: "Parcours des milliers de produits de qualité." },
              { step: "02", title: "Commande facilement", desc: "Paiement sécurisé et livraison à ton adresse." },
              { step: "03", title: "Reçois ta commande", desc: "Livraison rapide et suivi en temps réel." },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-14 h-14 rounded-2xl bg-zavano-600/20 text-zavano-400 font-bold text-xl flex items-center justify-center mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Shield, title: "Paiement sécurisé", desc: "Vos paiements sont protégés" },
            { icon: Truck, title: "Livraison rapide", desc: "Partout au Cameroun" },
            { icon: RotateCcw, title: "Retour facile", desc: "Sous 7 jours" },
            { icon: Headphones, title: "Support 24/7", desc: "Nous sommes là pour vous" },
          ].map((b) => (
            <div key={b.title} className="card p-5 flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-zavano-600/15 flex items-center justify-center shrink-0">
                <b.icon className="w-5 h-5 text-zavano-400" />
              </div>
              <div>
                <h4 className="font-medium text-sm">{b.title}</h4>
                <p className="text-xs text-gray-500">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
