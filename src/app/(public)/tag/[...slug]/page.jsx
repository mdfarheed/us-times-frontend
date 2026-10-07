import { notFound } from 'next/navigation';
import PostListView from '@/components/views/PostListView';
import { getTag } from '@/services/publicService';
import { toMetadata } from '@/utils/metadata';
import { parseSegments } from '@/utils/resolvePage';

export const revalidate = 300;
export const generateStaticParams = async () => [];

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { path, page } = parseSegments(slug);
  const data = await getTag(path, page);
  return data ? toMetadata(data.seo) : {};
}

export default async function TagPage({ params }) {
  const { slug } = await params;
  const { path, page } = parseSegments(slug);
  const data = await getTag(path, page);
  if (!data) notFound();
  return (
    <PostListView testId="tag-page" breadcrumbs={data.breadcrumbs} schema={data.schema} kicker="Topic" title={`#${data.tag.name}`}
      description={data.tag.description || `${data.pagination.total} stories tagged ${data.tag.name}.`} posts={data.posts} pagination={data.pagination} basePath={`/tag/${data.tag.slug}`} />
  );
}
