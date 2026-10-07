import { metadataFor, renderPath } from '@/utils/resolvePage';
import { getTree } from '@/services/publicService';

export const revalidate = 300;

export async function generateStaticParams() {
  const tree = await getTree();
  return tree.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  return metadataFor([category]);
}

export default async function CategoryPage({ params }) {
  const { category } = await params;
  return renderPath([category]);
}
