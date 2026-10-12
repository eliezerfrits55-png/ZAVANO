import ComingSoonSection from "../../../components/dashboard/ComingSoonSection";

export default async function AdminSectionPage({ params }) {
  const resolvedParams = await params;
  return <ComingSoonSection area="administration" section={resolvedParams.section.join("-")} />;
}
