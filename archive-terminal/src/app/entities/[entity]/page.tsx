import { getAllOrganizations, getAllEntities, getAllLocations, getAllTechnologies, getAllVessels } from '@/lib/data';
import { encodeSlug, decodeSlug } from '@/lib/slug';
import { EntityDetail } from '@/components/pages/EntityDetail';

export function generateStaticParams() {
  return [
    ...getAllOrganizations(),
    ...getAllEntities(),
    ...getAllLocations(),
    ...getAllTechnologies(),
    ...getAllVessels(),
  ].map(entity => ({ entity: encodeSlug(entity) }));
}

export default async function EntityPage({
  params,
}: {
  params: Promise<{ entity: string }>;
}) {
  const { entity } = await params;
  return <EntityDetail entity={decodeSlug(decodeURIComponent(entity))} />;
}
