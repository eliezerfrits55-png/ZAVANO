import Link from "next/link";
import { Store, TrendingUp, Truck, Wallet } from "lucide-react";

const avantages = [
  { icon: TrendingUp, title: "Une audience prête à acheter", text: "Accède à des milliers de clients à Yaoundé et Douala sans investir dans ta propre boutique en ligne." },
  { icon: Truck, title: "Livraison gérée pour toi", text: "ZAVANO s'occupe du suivi GPS et de la livraison — concentre-toi sur tes produits." },
  { icon: Wallet, title: "Paiement Mobile Money sécurisé", text: "Reçois tes paiements directement via MTN Mobile Money ou Orange Money." },
];

export default function DevenirVendeurPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center">
      <Store className="w-12 h-12 text-zavano-400 mx-auto mb-4" />
      <h1 className="text-3xl font-bold mb-3">Vends tes produits sur ZAVANO</h1>
      <p className="text-gray-400 mb-10">Rejoins les vendeurs qui développent leur activité grâce à la marketplace 100% Cameroun.</p>

      <div className="grid sm:grid-cols-3 gap-4 text-left mb-10">
        {avantages.map((a) => (
          <div key={a.title} className="card p-5">
            <a.icon className="w-6 h-6 text-zavano-400 mb-3" />
            <h3 className="font-semibold text-sm mb-1">{a.title}</h3>
            <p className="text-xs text-gray-400">{a.text}</p>
          </div>
        ))}
      </div>

      <Link href="/inscription" className="btn-primary py-3 px-8 inline-block">
        Créer ma boutique
      </Link>
    </div>
  );
}
