export const metadata = { title: "Politique de cookies | ZAVANO" };

export default function CookiesPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-2xl font-bold mb-3">Politique de cookies</h1>
      <p className="text-sm text-gray-500 mb-8">Dernière mise à jour : 10 octobre 2026</p>
      <div className="text-gray-400 text-sm space-y-5 leading-relaxed">
        <p><strong className="text-white">1. Définition.</strong> Un cookie est un petit fichier enregistré sur votre appareil pour permettre à un site de mémoriser certaines informations.</p>
        <p><strong className="text-white">2. Cookies nécessaires.</strong> Ils permettent la connexion, le panier, la sécurité et le fonctionnement du paiement. Ils sont indispensables au service.</p>
        <p><strong className="text-white">3. Cookies optionnels.</strong> Les cookies de mesure d&apos;audience ou de personnalisation ne sont déposés qu&apos;avec votre consentement. Aucun cookie publicitaire n&apos;est utilisé par ZAVANO à ce jour.</p>
        <p><strong className="text-white">4. Votre choix.</strong> Le bandeau vous permet d&apos;accepter, de refuser ou de personnaliser les cookies optionnels. Votre choix est conservé localement sur votre appareil.</p>
        <p><strong className="text-white">5. Gestion.</strong> Vous pouvez supprimer les cookies dans les réglages de votre navigateur. La suppression des cookies nécessaires peut empêcher certaines fonctions de marcher correctement.</p>
        <p>Pour toute question, contactez-nous depuis la page <a href="/contact" className="text-zavano-300 hover:text-white underline">Contact</a>.</p>
      </div>
    </div>
  );
}
