import Link from 'next/link';

export default function SectionHeader({ title, href, color, as: Tag = 'h2', testId }) {
  return (
    <div className="mb-6 flex items-end justify-between border-t-[3px] pt-3" style={{ borderColor: color || 'rgb(var(--ink))' }} data-testid={testId}>
      <Tag className="font-serif text-xl font-bold tracking-tight sm:text-2xl">
        {href ? <Link href={href} className="headline-link">{title}</Link> : title}
      </Tag>
      {href && <Link href={href} className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent">More →</Link>}
    </div>
  );
}
