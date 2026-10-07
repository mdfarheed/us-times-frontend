import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

// Pure-CSS mega menu (hover + focus-within) generated from the category tree. Zero client JS.
export default function MegaMenu({ tree = [] }) {
  const items = tree.filter((c) => c.showInMenu);
  return (
    <ul className="container-x hidden items-stretch justify-center gap-0 md:flex" data-testid="mega-menu">
      {items.map((cat) => (
        <li key={cat._id} className="group relative">
          <Link href={`/${cat.path}`} className="flex items-center gap-1 px-3 py-3 text-[13px] font-bold uppercase tracking-wide text-ink transition-colors hover:text-accent lg:px-4" data-testid={`nav-${cat.slug}`}>
            {cat.name}
            {cat.children?.length > 0 && <ChevronDown size={12} className="opacity-50 transition-transform group-hover:rotate-180" aria-hidden />}
          </Link>
          {cat.children?.length > 0 && (
            <div className="invisible absolute left-1/2 top-full z-50 w-[min(560px,90vw)] -translate-x-1/2 translate-y-1 opacity-0 transition-[opacity,transform] duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="mt-px grid grid-cols-2 gap-x-8 gap-y-4 border border-hairline border-t-[3px] border-t-accent bg-card p-6 shadow-xl">
                {cat.children.map((sub) => (
                  <div key={sub._id}>
                    <Link href={`/${sub.path}`} className="font-serif text-base font-bold text-ink headline-link">{sub.name}</Link>
                    {sub.children?.length > 0 && (
                      <ul className="mt-1.5 space-y-1">
                        {sub.children.map((s3) => (
                          <li key={s3._id}><Link href={`/${s3.path}`} className="text-sm text-muted transition-colors hover:text-accent">{s3.name}</Link></li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
                <Link href={`/${cat.path}`} className="col-span-2 border-t border-hairline pt-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent">All {cat.name} →</Link>
              </div>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
