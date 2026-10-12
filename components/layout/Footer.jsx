import Link from "next/link";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark-800 border-t border-purple-900/30 mt-auto">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-zavano-600 rounded-xl flex items-center justify-center font-bold text-lg">
                Z
              </div>
              <span className="font-bold text-lg">ZAVANO</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              La marketplace 100% Cameroun pour un style qui te ressemble.
            </p>
            <div className="flex gap-3">
              {[ [Facebook, "Facebook"], [Instagram, "Instagram"], [Twitter, "X (Twitter)"], [Youtube, "YouTube"] ].map(([Icon, label]) => (
                <a key={label} href="#" aria-label={label} className="w-9 h-9 rounded-lg bg-dark-700 flex items-center justify-center hover:bg-zavano-600 transition">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4 text-sm">Catégories</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/catalogue?cat=chaussures" className="hover:text-zavano-400">Chaussures</Link></li>
              <li><Link href="/catalogue?cat=vetements" className="hover:text-zavano-400">Vêtements</Link></li>
              <li><Link href="/catalogue?cat=sacs" className="hover:text-zavano-400">Sacs</Link></li>
              <li><Link href="/catalogue?cat=accessoires" className="hover:text-zavano-400">Accessoires</Link></li>
              <li><Link href="/catalogue?cat=promotions" className="hover:text-zavano-400">Promotions</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Aide & Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/aide" className="hover:text-zavano-400">Centre d&apos;aide</Link></li>
              <li><Link href="/retours" className="hover:text-zavano-400">Retours & Remboursements</Link></li>
              <li><Link href="/remboursement" className="hover:text-zavano-400">Erreur de paiement</Link></li>
              <li><Link href="/suivi" className="hover:text-zavano-400">Suivi de commande</Link></li>
              <li><Link href="/contact" className="hover:text-zavano-400">Nous contacter</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">À propos</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/a-propos" className="hover:text-zavano-400">Qui sommes-nous ?</Link></li>
              <li><Link href="/devenir-vendeur" className="hover:text-zavano-400">Devenir vendeur</Link></li>
              <li><Link href="/conditions" className="hover:text-zavano-400">Conditions d&apos;utilisation</Link></li>
              <li><Link href="/cookies" className="hover:text-zavano-400">Politique de cookies</Link></li>
              <li><Link href="/confidentialite" className="hover:text-zavano-400">Politique de confidentialité</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Paiement sécurisé</h4>
            <div className="flex flex-wrap gap-2">
              {["VISA", "MC", "MTN", "OM"].map((p) => (
                <span key={p} className="bg-dark-700 text-xs px-2.5 py-1.5 rounded-md text-gray-300 font-medium">
                  {p}
                </span>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-4">Livraison 24h-48h à Yaoundé & Douala</p>
          </div>
        </div>

        <div className="border-t border-purple-900/30 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2026 ZAVANO. Tous droits réservés. Made in Cameroun 🇨🇲</p>
          <div className="flex gap-4">
            <span>FR</span>
            <span className="text-gray-600">|</span>
            <span className="hover:text-white cursor-pointer">EN</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
