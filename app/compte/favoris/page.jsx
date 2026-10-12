import Link from "next/link";
import { Heart } from "lucide-react";

export default function FavorisPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold">Mes favoris</h1>
          <p className="text-sm text-gray-400 mt-1">Retrouvez ici les produits que vous souhaitez garder de côté.</p>
        </div>
        <Link href="/compte" className="text-sm text-zavano-400 hover:underline">
          Retour au compte
        </Link>
      </div>

      <section className="card p-8 text-center">
        <Heart className="w-8 h-8 text-zavano-400 mx-auto mb-3" />
        <h2 className="font-semibold">Aucun favori pour le moment</h2>
        <p className="text-sm text-gray-400 mt-2">Parcourez le catalogue pour découvrir les produits qui vous plaisent.</p>
        <Link href="/catalogue" className="btn-primary inline-flex items-center justify-center mt-5">
          Découvrir le catalogue
        </Link>
      </section>
    </main>
  );
}
