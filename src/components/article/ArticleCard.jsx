import Link from 'next/link';
import SmartImage from '@/components/common/SmartImage';
import { timeAgo } from '@/utils/format';

const Kicker = ({ post }) => post.category && (
  <Link href={`/${post.category.path}`} className="kicker hover:underline" style={post.category.color ? { color: post.category.color } : undefined}>
    {post.type === 'opinion' ? 'Opinion' : post.category.name}
  </Link>
);

const Meta = ({ post }) => (
  <p className="mt-2 flex flex-wrap items-center gap-x-2 font-mono text-[11px] uppercase tracking-wider text-muted">
    {post.author?.name && <span>{post.author.name}</span>}
    {post.publishedAt && <><span aria-hidden>·</span><time dateTime={post.publishedAt}>{timeAgo(post.publishedAt)}</time></>}
    {post.readingTime && <><span aria-hidden>·</span><span>{post.readingTime} min read</span></>}
  </p>
);

// Variants: lead (hero), standard (image top), horizontal (thumb left), compact (text only).
export default function ArticleCard({ post, variant = 'standard', priority = false, showExcerpt = true }) {
  const id = `article-card-${post.slug}`;
  if (variant === 'lead') {
    return (
      <article className="group" data-testid={id}>
        <Link href={post.url} aria-label={post.title}><SmartImage image={post.featuredImage} priority={priority} sizes="(min-width:1024px) 58vw, 100vw" ratio="aspect-[16/10]" /></Link>
        <div className="mt-5"><Kicker post={post} /></div>
        <h2 className="mt-2 font-serif text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl lg:text-[44px]">
          <Link href={post.url} className="headline-link">{post.title}</Link>
        </h2>
        {post.subtitle && <p className="mt-3 text-lg leading-relaxed text-ink2">{post.subtitle}</p>}
        <Meta post={post} />
      </article>
    );
  }
  if (variant === 'horizontal') {
    return (
      <article className="group grid grid-cols-[1fr_112px] gap-4 sm:grid-cols-[1fr_160px]" data-testid={id}>
        <div>
          <Kicker post={post} />
          <h3 className="mt-1 font-serif text-lg font-bold leading-snug"><Link href={post.url} className="headline-link">{post.title}</Link></h3>
          {showExcerpt && post.excerpt && <p className="mt-1 line-clamp-2 text-sm text-ink2">{post.excerpt}</p>}
          <Meta post={post} />
        </div>
        <Link href={post.url} aria-label={post.title} tabIndex={-1}><SmartImage image={post.featuredImage} sizes="160px" ratio="aspect-square sm:aspect-[4/3]" /></Link>
      </article>
    );
  }
  if (variant === 'compact') {
    return (
      <article className="group" data-testid={id}>
        <Kicker post={post} />
        <h3 className="mt-1 font-serif text-[17px] font-bold leading-snug"><Link href={post.url} className="headline-link">{post.title}</Link></h3>
        <Meta post={post} />
      </article>
    );
  }
  return (
    <article className="group" data-testid={id}>
      <Link href={post.url} aria-label={post.title} tabIndex={-1}><SmartImage image={post.featuredImage} priority={priority} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" /></Link>
      <div className="mt-4"><Kicker post={post} /></div>
      <h3 className="mt-1.5 font-serif text-xl font-bold leading-snug"><Link href={post.url} className="headline-link">{post.title}</Link></h3>
      {showExcerpt && post.excerpt && <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-ink2">{post.excerpt}</p>}
      <Meta post={post} />
    </article>
  );
}
