import Link from 'next/link';
import Image from 'next/image';

export default function AuthorBox({ author, compact = false }) {
  if (!author) return null;
  const avatar = author.avatar?.url ? (
    <Image src={author.avatar.url} alt={author.name} width={compact ? 40 : 64} height={compact ? 40 : 64} className="rounded-full object-cover" style={{ width: compact ? 40 : 64, height: compact ? 40 : 64 }} />
  ) : (
    <span className={`flex items-center justify-center rounded-full bg-ink font-serif font-bold text-paper ${compact ? 'h-10 w-10' : 'h-16 w-16 text-xl'}`}>{author.name?.[0]}</span>
  );
  if (compact) {
    return (
      <div className="flex items-center gap-3" data-testid="article-author">
        {avatar}
        <div className="leading-tight">
          <Link href={`/author/${author.slug}`} rel="author" className="text-sm font-bold hover:text-accent">By {author.name}</Link>
          {author.jobTitle && <p className="text-xs text-muted">{author.jobTitle}</p>}
        </div>
      </div>
    );
  }
  return (
    <aside className="card flex gap-5 p-6" data-testid="author-box">
      {avatar}
      <div>
        <p className="kicker !text-muted">About the author</p>
        <Link href={`/author/${author.slug}`} className="mt-1 block font-serif text-xl font-bold hover:text-accent">{author.name}</Link>
        {author.jobTitle && <p className="text-sm text-muted">{author.jobTitle}</p>}
        {author.bio && <p className="mt-2 text-sm leading-relaxed text-ink2">{author.bio}</p>}
      </div>
    </aside>
  );
}
