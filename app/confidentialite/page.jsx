export const metadata = { title: "Politique de confidentialité | ZAVANO" };

export default function ConfidentialitePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-2xl font-bold mb-3">Politique de confidentialité</h1>
      <p className="text-sm text-gray-500 mb-8">Dernière mise à jour : 10 octobre 2026</p>
      <div className="text-gray-400 text-sm space-y-5 leading-relaxed">
        <p><strong className="text-white">Données collectées au strict nécessaire.</strong> Nous collectons votre nom, adresse e-mail, numéro de téléphone, adresse de livraison, historique de commandes et les informations indispensables au paiement. Les données facultatives sont clairement indiquées comme telles.</p>
        <p><strong className="text-white">Finalités.</strong> Ces données servent à créer votre compte, traiter vos commandes, assurer la livraison, sécuriser les paiements, répondre au support et respecter nos obligations légales. Nous ne vendons pas vos données et n&apos;utilisons pas de publicité comportementale.</p>
        <p><strong className="text-white">Partage limité.</strong> Seules les données nécessaires sont transmises au livreur assigné, au prestataire de paiement et aux prestataires techniques qui font fonctionner ZAVANO. Votre code PIN Mobile Money n&apos;est jamais demandé ni stocké par ZAVANO.</p>
        <p><strong className="text-white">Conservation et sécurité.</strong> Les données sont conservées pendant la durée nécessaire à ces finalités, puis supprimées ou archivées selon les obligations applicables. Les mots de passe sont hashés et les accès sont protégés.</p>
        <p><strong className="text-white">Vos droits.</strong> Vous pouvez demander l&apos;accès, la rectification, la suppression ou la limitation de vos données via la page <a href="/contact" className="text-zavano-300 hover:text-white underline">Contact</a>. Vous pouvez aussi retirer votre consentement lorsqu&apos;un traitement repose sur celui-ci.</p>
      </div>
    </div>
  );
}
