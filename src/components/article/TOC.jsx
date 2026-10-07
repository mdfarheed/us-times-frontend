export default function TOC({ items = [] }) {
  if (items.length < 2) return null;
  return (
    <nav aria-label="Table of contents" className="card p-5" data-testid="article-toc">
      <p className="kicker !text-ink">In this article</p>
      <ol className="mt-3 space-y-2 text-sm">
        {items.map((t) => (
          <li key={t.id} className={t.level === 3 ? 'pl-4' : t.level === 4 ? 'pl-8' : ''}>
            <a href={`#${t.id}`} className="text-ink2 transition-colors hover:text-accent">{t.text}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
