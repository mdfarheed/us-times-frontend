import Link from 'next/link';
import SmartImage from '@/components/common/SmartImage';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import ArticleBody from '@/components/article/ArticleBody';
import AuthorBox from '@/components/article/AuthorBox';
import ShareBar from '@/components/article/ShareBar';
import TOC from '@/components/article/TOC';
import RelatedPosts from '@/components/article/RelatedPosts';
import AdSlot from '@/components/article/AdSlot';
import ViewBeacon from '@/components/article/ViewBeacon';
import JsonLd from '@/components/seo/JsonLd';
import { formatDateTime } from '@/utils/format';

function Dates({ post }) {
  const updated = post.updatedAt && new Date(post.updatedAt) - new Date(post.publishedAt) > 3600000;
  return (
    <div className="font-mono text-[11px] uppercase tracking-wider text-muted">
      <p>Published <time dateTime={post.publishedAt} data-testid="article-published">{formatDateTime(post.publishedAt)}</time></p>
      {updated && <p>Updated <time dateTime={post.updatedAt} data-testid="article-updated">{formatDateTime(post.updatedAt)}</time></p>}
    </div>
  );
}

function PrevNext({ prev, next }) {
  if (!prev && !next) return null;
  return (
    <nav aria-label="More in this section" className="mt-12 grid gap-4 border-y border-hairline py-6 sm:grid-cols-2" data-testid="article-prev-next">
      {prev ? <Link href={prev.url} className="group"><span className="kicker !text-muted">← Previous</span><p className="mt-1 font-serif text-lg font-bold group-hover:text-accent">{prev.title}</p></Link> : <span />}
      {next && <Link href={next.url} className="group sm:text-right"><span className="kicker !text-muted">Next →</span><p className="mt-1 font-serif text-lg font-bold group-hover:text-accent">{next.title}</p></Link>}
    </nav>
  );
}

export default function ArticleView({ data }) {
  const { post, breadcrumbs, related, prev, next, schema } = data;
  const img = post.featuredImage;
  return (
    <div className="container-x py-8">
      <JsonLd data={schema} />
      <ViewBeacon id={post._id} />
      <Breadcrumbs items={breadcrumbs} />
      <article className="mt-6" data-testid="article-page">
        <header className="max-w-4xl">
          <Link href={`/${post.category.path}`} className="kicker" style={post.category.color ? { color: post.category.color } : undefined}>{post.type === 'opinion' ? 'Opinion' : post.category.name}</Link>
          <h1 className="mt-3 font-serif text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl" data-testid="article-title">{post.title}</h1>
          {post.subtitle && <p className="mt-4 text-xl leading-relaxed text-ink2" data-testid="article-subtitle">{post.subtitle}</p>}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-hairline py-4">
            <div className="flex flex-wrap items-center gap-6">
              <AuthorBox author={post.author} compact />
              <Dates post={post} />
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted" data-testid="article-reading-time">{post.readingTime} min read · {post.wordCount?.toLocaleString()} words</span>
            </div>
            <ShareBar url={post.url} title={post.title} />
          </div>
        </header>

        {img?.url && (
          <figure className="mt-8" data-testid="article-featured-image">
            <SmartImage image={img} priority sizes="(min-width:1320px) 1240px, 100vw" ratio="aspect-[16/9]" />
            {(img.caption || img.credit) && (
              <figcaption className="mt-2 text-sm text-muted">{img.caption} {img.credit && <span className="font-mono text-[11px] uppercase tracking-wider">Photo: {img.credit}</span>}</figcaption>
            )}
          </figure>
        )}

        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ArticleBody html={post.content} />
            {post.tags?.length > 0 && (
              <ul className="mt-10 flex max-w-measure flex-wrap gap-2" data-testid="article-tags">
                {post.tags.map((t) => <li key={t._id}><Link href={`/tag/${t.slug}`} className="chip">#{t.name}</Link></li>)}
              </ul>
            )}
            <div className="mt-10 max-w-measure"><AuthorBox author={post.author} /></div>
            <PrevNext prev={prev} next={next} />
          </div>
          <aside className="space-y-8 lg:col-span-4 lg:border-l lg:border-hairline lg:pl-8">
            <div className="lg:sticky lg:top-20 space-y-8">
              <TOC items={post.toc} />
              <AdSlot size="rectangle" />
            </div>
          </aside>
        </div>
      </article>
      <RelatedPosts posts={related} />
    </div>
  );
}
