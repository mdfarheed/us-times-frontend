import Link from 'next/link';

const href = (base, n) => (n <= 1 ? base : `${base}${base.includes('?') ? '&' : '?'}page=${n}`);

// Clean ?page= URLs; rel prev/next hoisted to <head> by React 19.
export default function Pagination({ basePath, page = 1, pages = 1 }) {
  if (pages <= 1) return null;
  const nums = Array.from({ length: pages }, (_, i) => i + 1).filter((n) => n === 1 || n === pages || Math.abs(n - page) <= 2);
  return (
    <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-1" data-testid="pagination">
      {page > 1 && <link rel="prev" href={href(basePath, page - 1)} />}
      {page < pages && <link rel="next" href={href(basePath, page + 1)} />}
      {page > 1 && <Link href={href(basePath, page - 1)} className="btn-ghost" data-testid="pagination-prev">← Prev</Link>}
      {nums.map((n, i) => (
        <span key={n} className="flex items-center">
          {i > 0 && n - nums[i - 1] > 1 && <span className="px-2 text-muted">…</span>}
          <Link href={href(basePath, n)} aria-current={n === page ? 'page' : undefined} className={`flex h-10 min-w-10 items-center justify-center rounded-md px-3 text-sm font-semibold ${n === page ? 'bg-ink text-paper' : 'hover:bg-subtle'}`} data-testid={`pagination-page-${n}`}>{n}</Link>
        </span>
      ))}
      {page < pages && <Link href={href(basePath, page + 1)} className="btn-ghost" data-testid="pagination-next">Next →</Link>}
    </nav>
  );
}
