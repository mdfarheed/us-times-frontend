import { metadataFor, renderPath } from '@/utils/resolvePage';
import { getStaticPaths } from '@/services/publicService';

export const revalidate = 300;

// Handles sub-categories, sub-sub-categories (any depth) and articles: /[category]/[...rest]
export async function generateStaticParams() {
  const { posts, categories } = await getStaticPaths();
  return [...posts, ...categories]
    .map((p) => p.replace(/^\//, '').split('/'))
    .filter((s) => s.length > 1)
    .map(([category, ...rest]) => ({ category, rest }));
}

export async function generateMetadata({ params }) {
  const { category, rest } = await params;
  return metadataFor([category, ...rest]);
}

export default async function NestedPage({ params }) {
  const { category, rest } = await params;
  return renderPath([category, ...rest]);
}
