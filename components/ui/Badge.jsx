const palettes = {
  gray: "bg-dark-700 text-gray-300 border-purple-900/30",
  blue: "bg-blue-600/20 text-blue-400 border-blue-600/40",
  yellow: "bg-yellow-600/20 text-yellow-400 border-yellow-600/40",
  purple: "bg-purple-600/20 text-purple-400 border-purple-600/40",
  green: "bg-green-600/20 text-green-400 border-green-600/40",
  red: "bg-red-600/20 text-red-400 border-red-600/40",
};

// Mappe les statuts métier ZAVANO vers une couleur cohérente partout dans l'app
export const STATUT_COMMANDE_COULEUR = {
  en_attente: "gray",
  confirmee: "blue",
  en_preparation: "yellow",
  en_livraison: "purple",
  livree: "green",
  annulee: "red",
};

export const STATUT_COMMANDE_LABEL = {
  en_attente: "En attente",
  confirmee: "Confirmée",
  en_preparation: "En préparation",
  en_livraison: "En livraison",
  livree: "Livrée",
  annulee: "Annulée",
};

export default function Badge({ color = "gray", children, className = "" }) {
  return (
    <span className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full border ${palettes[color] || palettes.gray} ${className}`}>
      {children}
    </span>
  );
}
