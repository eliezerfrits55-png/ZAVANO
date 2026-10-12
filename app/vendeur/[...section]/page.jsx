import ComingSoonSection from "../../../components/dashboard/ComingSoonSection";

export default async function VendeurSectionPage({ params }) {
  const resolvedParams = await params;
  return <ComingSoonSection area="vendeur" section={resolvedParams.section.join("-")} />;
}
