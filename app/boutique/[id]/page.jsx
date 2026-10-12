import Link from "next/link";
import { ArrowLeft, MapPin, Star, Store } from "lucide-react";

const products = [
  { name: "Nike Air Force 1 '07", price: "50 000 FCFA", image: "👟" },
  { name: "Adidas Ultraboost 22", price: "40 000 FCFA", image: "👟" },
  { name: "New Balance 530", price: "30 000 FCFA", image: "👟" },
  { name: "Puma RS-X Reinvent", price: "28 000 FCFA", image: "👟" },
];

export default async function BoutiqueDetailPage({ params }) {
  const { id } = await params;
  const nom = id.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-6 py-8">
      <Link href="/boutiques" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-6"><ArrowLeft className="w-4 h-4" /> Toutes les boutiques</Link>
      <section className="card p-6 md:p-8 mb-8 flex flex-col md:flex-row md:items-center gap-5">
        <div className="w-20 h-20 rounded-2xl bg-zavano-600 flex items-center justify-center shrink-0"><Store className="w-10 h-10" /></div>
        <div className="flex-1"><p className="text-xs uppercase tracking-wider text-zavano-400 font-semibold mb-1">Boutique vérifiée</p><h1 className="text-3xl font-bold">{nom}</h1><div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mt-2"><span className="inline-flex items-center gap-1 text-yellow-400"><Star className="w-4 h-4 fill-current" /> 4,8 (215 avis)</span><span className="inline-flex items-center gap-1"><MapPin className="w-4 h-4" /> Yaoundé, Cameroun</span><span>Actif depuis 2024</span></div></div>
        <Link href="/contact" className="btn-secondary text-center">Contacter la boutique</Link>
      </section>
      <div className="flex items-center justify-between mb-4"><div><h2 className="text-xl font-bold">Produits de la boutique</h2><p className="text-sm text-gray-400 mt-1">Découvrez les meilleures ventes de {nom}.</p></div><Link href="/catalogue" className="text-sm text-zavano-400 hover:underline">Voir tout le catalogue</Link></div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{products.map((product) => <article key={product.name} className="card overflow-hidden group"><div className="aspect-square bg-dark-600 flex items-center justify-center text-6xl">{product.image}</div><div className="p-4"><p className="text-xs text-gray-500">Sneakers</p><h3 className="font-medium text-sm mt-1 group-hover:text-zavano-300">{product.name}</h3><p className="font-bold text-zavano-400 mt-2">{product.price}</p><Link href="/catalogue" className="btn-primary block text-center text-xs py-2 mt-3">Voir le produit</Link></div></article>)}</div>
    </div>
  );
}
