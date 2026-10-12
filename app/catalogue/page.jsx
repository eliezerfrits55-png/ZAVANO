"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Star, SlidersHorizontal, Grid3X3, List, ShoppingCart, Loader2 } from "lucide-react";
import { useCart } from "../../context/CartContext";

const filters = {
  categories: ["Sneakers", "Chaussures", "Sandales", "Vêtements", "Accessoires", "Sacs"],
  genders: ["Homme", "Femme", "Unisexe"],
};

export default function CataloguePage() {
  const { addToCart } = useCart();
  const [view, setView] = useState("grid");
  const [sort, setSort] = useState("popular");
  const [categorie, setCategorie] = useState("");
  const [genre, setGenre] = useState("");
  const [produits, setProduits] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState("");
  const [added, setAdded] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ sort });
    if (categorie) params.set("categorie", categorie);
    if (genre) params.set("genre", genre);

    setLoading(true);
    setErreur("");

    fetch(`/api/produits?${params.toString()}`, { signal: controller.signal })
      .then((res) => res.json())
      .then((data) => {
        if (data.error) throw new Error(data.error);
        setProduits(data.produits || []);
        setTotal(data.total || 0);
      })
      .catch((error) => {
        if (error.name !== "AbortError") setErreur("Impossible de charger le catalogue pour le moment.");
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [sort, categorie, genre]);

  function handleAddToCart(e, produit) {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ id: produit._id, nom: produit.nom, prix: produit.prix, image: produit.image });
    setAdded(produit._id);
    setTimeout(() => setAdded(null), 1500);
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-8">
      <div className="mb-6">
        <p className="text-sm text-gray-500 mb-1">Accueil / Catalogue</p>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-bold">
            Catalogue <span className="text-gray-500 text-base font-normal">({total} produits)</span>
          </h1>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-dark-700 rounded-lg p-1">
              <button onClick={() => setView("grid")} className={`p-1.5 rounded ${view === "grid" ? "bg-zavano-600" : ""}`}>
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button onClick={() => setView("list")} className={`p-1.5 rounded ${view === "list" ? "bg-zavano-600" : ""}`}>
                <List className="w-4 h-4" />
              </button>
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-dark-700 border border-purple-900/40 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-zavano-500"
            >
              <option value="popular">Popularité</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
              <option value="newest">Nouveautés</option>
              <option value="rating">Meilleures notes</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex gap-8">
        <aside className="hidden lg:block w-64 shrink-0 space-y-6">
          <div className="card p-5">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4" /> Filtres
            </h3>

            <div className="mb-5">
              <h4 className="text-sm font-medium text-gray-300 mb-2">Catégorie</h4>
              <div className="space-y-1.5">
                <FilterRadio name="categorie" label="Toutes" checked={!categorie} onChange={() => setCategorie("")} />
                {filters.categories.map((c) => (
                  <FilterRadio key={c} name="categorie" label={c} checked={categorie === c} onChange={() => setCategorie(c)} />
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-300 mb-2">Genre</h4>
              <div className="space-y-1.5">
                <FilterRadio name="genre" label="Tous" checked={!genre} onChange={() => setGenre("")} />
                {filters.genders.map((g) => (
                  <FilterRadio key={g} name="genre" label={g} checked={genre === g} onChange={() => setGenre(g)} />
                ))}
              </div>
            </div>
          </div>
        </aside>

        <div className="flex-1">
          {loading && (
            <div className="flex items-center justify-center py-20 text-gray-400 gap-2">
              <Loader2 className="w-5 h-5 animate-spin" /> Chargement des produits...
            </div>
          )}

          {!loading && erreur && (
            <div className="text-center py-20 text-red-400">{erreur}</div>
          )}

          {!loading && !erreur && produits.length === 0 && (
            <div className="text-center py-20 text-gray-400">Aucun produit ne correspond à ces filtres.</div>
          )}

          {!loading && !erreur && produits.length > 0 && (
            <div className={`grid gap-4 ${view === "grid" ? "grid-cols-2 md:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"}`}>
              {produits.map((p) => (
                <Link
                  key={p._id}
                  href={`/produit/${p._id}`}
                  className={`card group overflow-hidden hover:border-zavano-500/50 transition relative ${view === "list" ? "flex" : ""}`}
                >
                  <div className={`relative bg-dark-600 flex items-center justify-center text-5xl ${view === "list" ? "w-36 h-36 shrink-0" : "aspect-square"}`}>
                    {p.image}
                    {p.discount > 0 && (
                      <span className="absolute top-2 left-2 bg-zavano-600 text-white text-xs font-bold px-2 py-0.5 rounded-md">
                        -{p.discount}%
                      </span>
                    )}
                  </div>
                  <div className="p-3 flex-1">
                    <p className="text-xs text-gray-500">{p.marque} · {p.categorie}</p>
                    <h3 className="font-medium text-sm leading-tight mt-0.5 group-hover:text-zavano-400 transition line-clamp-2">{p.nom}</h3>
                    <div className="flex items-center gap-1 text-xs text-yellow-400 mt-1.5">
                      <Star className="w-3 h-3 fill-current" />
                      <span>{p.note || "—"}</span>
                      <span className="text-gray-500">({p.avis || 0})</span>
                    </div>
                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="font-bold text-zavano-400">{p.prix.toLocaleString("fr-FR")} FCFA</span>
                      {p.ancienPrix && (
                        <span className="text-xs text-gray-500 line-through">{p.ancienPrix.toLocaleString("fr-FR")}</span>
                      )}
                    </div>
                    <button
                      onClick={(e) => handleAddToCart(e, p)}
                      className="mt-3 btn-primary text-sm py-1.5 px-4 w-full flex items-center justify-center gap-1.5"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      {added === p._id ? "Ajouté ✓" : "Ajouter au panier"}
                    </button>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterRadio({ name, label, checked, onChange }) {
  return (
    <label className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer hover:text-white">
      <input type="radio" name={name} checked={checked} onChange={onChange} className="border-purple-800 text-zavano-600 focus:ring-zavano-500 bg-dark-900" />
      {label}
    </label>
  );
}
