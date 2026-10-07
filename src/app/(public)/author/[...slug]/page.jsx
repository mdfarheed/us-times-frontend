import Image from 'next/image';
import { notFound } from 'next/navigation';
import PostListView from '@/components/views/PostListView';
import { getAuthor } from '@/services/publicService';
import { toMetadata } from '@/utils/metadata';
import { parseSegments } from '@/utils/resolvePage';

export const revalidate = 300;
export const generateStaticParams = async () => [];

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { path, page } = parseSegments(slug);
  const data = await getAuthor(path, page);
  return data ? toMetadata(data.seo) : {};
}

export default async function AuthorPage({ params }) {
  const { slug } = await params;
  const { path, page } = parseSegments(slug);
  const data = await getAuthor(path, page);
  if (!data) notFound();
  const a = data.author;
  const header = (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-center" data-testid="author-header">
      {a.avatar?.url && <Image src={a.avatar.url} alt={a.name} width={120} height={120} priority className="h-28 w-28 rounded-full object-cover" />}
      <div>
        <p className="kicker">{a.jobTitle || 'Contributor'}</p>
        <h1 className="mt-2 font-serif text-4xl font-extrabold sm:text-5xl lg:text-6xl">{a.name}</h1>
        {a.bio && <p className="mt-3 max-w-2xl text-lg text-ink2">{a.bio}</p>}
        <a href={data.rss} className="mt-3 inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-muted hover:text-accent">RSS feed</a>
      </div>
    </div>
  );
  return <PostListView testId="author-page" breadcrumbs={data.breadcrumbs} schema={data.schema} header={header} posts={data.posts} pagination={data.pagination} basePath={`/author/${a.slug}`} />;
}
