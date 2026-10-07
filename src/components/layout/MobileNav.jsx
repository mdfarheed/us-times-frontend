import Link from 'next/link';
import { Menu } from 'lucide-react';

function Branch({ nodes, depth = 0 }) {
  return (
    <ul className={depth ? 'ml-3 border-l border-hairline pl-3' : ''}>
      {nodes.filter((n) => n.showInMenu !== false).map((n) => (
        <li key={n._id} className="py-1">
          <Link href={`/${n.path}`} className={depth ? 'text-sm text-ink2 hover:text-accent' : 'font-serif text-lg font-bold hover:text-accent'}>{n.name}</Link>
          {n.children?.length > 0 && <Branch nodes={n.children} depth={depth + 1} />}
        </li>
      ))}
    </ul>
  );
}

// <details>-based drawer: accessible and JS-free.
export default function MobileNav({ tree = [] }) {
  return (
    <details className="group" data-testid="mobile-nav">
      <summary className="list-none rounded-full p-2 hover:bg-subtle [&::-webkit-details-marker]:hidden" aria-label="Open menu" data-testid="mobile-nav-toggle">
        <Menu size={22} />
      </summary>
      <div className="fixed inset-x-0 top-[72px] z-50 max-h-[80vh] overflow-y-auto border-y border-hairline bg-card p-6 shadow-2xl">
        <Branch nodes={tree} />
        <Link href="/search" className="btn-dark mt-6 w-full">Search</Link>
      </div>
    </details>
  );
}
