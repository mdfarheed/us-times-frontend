import Link from 'next/link';
import MainLayout from '@/layouts/MainLayout';
import ArticleCard from '@/components/article/ArticleCard';
import { getLatest } from '@/services/publicService';

export const metadata = { title: 'Page not found', robots: { index: false } };

export default async function NotFound() {
  const posts = await getLatest(4);
  return (
    <MainLayout>
      <section className="container-x py-16" data-testid="not-found-page">
        <p className="kicker">Error 404</p>
        <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl lg:text-6xl">This page has moved or no longer exists.</h1>
        <p className="mt-4 max-w-xl text-ink2">The story you were looking for may have been updated or removed. Try searching, or catch up on the latest headlines below.</p>
        <form action="/search" className="mt-8 flex max-w-lg gap-2" role="search">
          <input name="q" className="input" placeholder="Search The Biz Frontier" aria-label="Search" data-testid="not-found-search-input" />
          <button className="btn-dark" type="submit">Search</button>
        </form>
        <Link href="/" className="mt-6 inline-block text-sm font-semibold text-accent" data-testid="not-found-home-link">← Back to homepage</Link>
        <div className="rule-strong mt-14 pt-6">
          <h2 className="font-serif text-2xl font-bold">Suggested stories</h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {posts.map((p) => <ArticleCard key={p._id} post={p} />)}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
