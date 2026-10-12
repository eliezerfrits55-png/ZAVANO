export function calculerCount(items) {
  return items.reduce((sum, it) => sum + it.quantite, 0);
}

export function calculerTotal(items) {
  return items.reduce((sum, it) => sum + it.quantite * it.prix, 0);
}
