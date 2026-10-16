import PostListView from '@/components/views/PostListView';
import { search } from '@/services/publicService';

export const metadata = { title: 'Search', robots: { index: false, follow: true }, alternates: { canonical: '/search' } };

export default async function SearchPage({ searchParams }) {
  const { q = '', page = '1' } = await searchParams;
  const data = q ? await search(q, page) : { posts: [], pagination: null };
  const header = (
    <>
      <p className="kicker">Search</p>
      <h1 className="mt-2 font-serif text-4xl font-extrabold sm:text-5xl">{q ? <>Results for “{q}”</> : 'Search The Biz Frontier'}</h1>
      <form action="/search" role="search" className="mt-6 flex max-w-2xl gap-2">
        <input name="q" defaultValue={q} className="input !py-3 !text-base" placeholder="Search news, topics, people…" aria-label="Search query" autoFocus data-testid="search-input" />
        <button type="submit" className="btn-dark !px-6" data-testid="search-submit">Search</button>
      </form>
      {q && <p className="mt-3 text-sm text-muted" data-testid="search-count">{data.pagination?.total || 0} results</p>}
    </>
  );
  return <PostListView testId="search-page" header={header} posts={data.posts} pagination={q ? data.pagination : null} basePath={`/search?q=${encodeURIComponent(q)}`} />;
}
