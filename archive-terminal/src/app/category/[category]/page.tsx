import { getAllCategories } from '@/lib/data';
import { encodeSlug, decodeSlug } from '@/lib/slug';
import { CategoryBrowser } from '@/components/pages/CategoryBrowser';

export function generateStaticParams() {
  return getAllCategories().map(cat => ({ category: encodeSlug(cat) }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  return <CategoryBrowser category={decodeSlug(decodeURIComponent(category))} />;
}
