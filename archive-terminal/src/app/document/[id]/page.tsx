import { getAllDocuments } from '@/lib/data';
import { DocumentReader } from '@/components/pages/DocumentReader';

export function generateStaticParams() {
  return getAllDocuments().map(doc => ({ id: String(doc.id) }));
}

export default async function DocumentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <DocumentReader id={Number(id)} />;
}
