import Link from 'next/link';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import Pagination from '@/components/common/Pagination';
import ArticleCard from '@/components/article/ArticleCard';
import AdSlot from '@/components/article/AdSlot';
import JsonLd from '@/components/seo/JsonLd';

export default function CategoryView({ data }) {
  const { category, children, featured, posts, breadcrumbs, pagination, schema } = data;
  const base = `/${category.path}`;
  const featuredIds = new Set(featured.map((p) => p._id));
  const list = posts.filter((p) => !featuredIds.has(p._id));
  const [lead, ...side] = featured;
  return (
    <div className="container-x py-8" data-testid="category-page">
      <JsonLd data={schema} />
      <Breadcrumbs items={breadcrumbs} />
      <header className="mt-6 border-b border-hairline pb-8">
        <p className="kicker" style={category.color ? { color: category.color } : undefined}>Section</p>
        <h1 className="mt-2 font-serif text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl" data-testid="category-title">{category.name}</h1>
        {category.description && <p className="mt-3 max-w-2xl text-lg text-ink2" data-testid="category-description">{category.description}</p>}
        {children.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2" data-testid="subcategory-chips">
            {children.map((c) => <li key={c._id}><Link href={`/${c.path}`} className="chip" data-testid={`subcategory-chip-${c.slug}`}>{c.name}</Link></li>)}
          </ul>
        )}
        <a href={data.rss} className="mt-4 inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-muted hover:text-accent">RSS feed</a>
      </header>

      {lead && (
        <section className="grid gap-8 border-b border-hairline py-8 lg:grid-cols-12" data-testid="category-featured">
          <div className="lg:col-span-8 lg:border-r lg:border-hairline lg:pr-8"><ArticleCard post={lead} variant="lead" priority /></div>
          <div className="flex flex-col gap-6 lg:col-span-4">{side.map((p) => <ArticleCard key={p._id} post={p} variant="horizontal" showExcerpt={false} />)}</div>
        </section>
      )}

      <div className="py-6"><AdSlot size="leaderboard" /></div>

      {list.length ? (
        <section className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3" data-testid="category-post-list" aria-label={`${category.name} stories`}>
          {list.map((p, i) => <ArticleCard key={p._id} post={p} priority={!lead && i < 2} />)}
        </section>
      ) : !lead && <p className="py-16 text-center text-muted" data-testid="category-empty">No stories in this section yet.</p>}

      <Pagination basePath={base} page={pagination.page} pages={pagination.pages} />
    </div>
  );
}
