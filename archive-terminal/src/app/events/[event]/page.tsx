import { getAllEvents } from '@/lib/data';
import { encodeSlug, decodeSlug } from '@/lib/slug';
import { EventDetail } from '@/components/pages/EventDetail';

export function generateStaticParams() {
  return getAllEvents().map(event => ({ event: encodeSlug(event) }));
}

export default async function EventPage({
  params,
}: {
  params: Promise<{ event: string }>;
}) {
  const { event } = await params;
  return <EventDetail event={decodeSlug(decodeURIComponent(event))} />;
}
