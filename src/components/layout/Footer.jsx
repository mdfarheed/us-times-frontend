import Link from 'next/link';

export default function Footer({ tree = [], settings = {} }) {
  const social = Object.entries(settings.social || {}).filter(([, v]) => v && v.startsWith('http'));
  return (
    <footer className="mt-20 bg-[#0B0F17] text-zinc-300" data-testid="site-footer">
      <div className="container-x py-14">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-serif text-4xl font-extrabold text-white">{settings.siteName || 'The Biz Frontier'}</p>
            <p className="mt-2 max-w-md text-sm text-zinc-400">{settings.tagline}</p>
          </div>
          <form action="/search" role="search" className="flex w-full max-w-sm gap-2">
            <input name="q" aria-label="Search" placeholder="Search the archive" className="w-full rounded-md border border-white/15 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-red-500" data-testid="footer-search-input" />
            <button className="btn bg-red-600 text-white hover:bg-red-700" type="submit">Go</button>
          </form>
        </div>
        <div className="grid grid-cols-2 gap-8 py-10 sm:grid-cols-3 lg:grid-cols-6">
          {tree.slice(0, 6).map((c) => (
            <div key={c._id}>
              <Link href={`/${c.path}`} className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:text-red-400">{c.name}</Link>
              <ul className="mt-3 space-y-2">
                {(c.children || []).slice(0, 5).map((s) => <li key={s._id}><Link href={`/${s.path}`} className="text-sm text-zinc-400 transition-colors hover:text-white">{s.name}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-zinc-500 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {settings.organization?.legalName || settings.siteName}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-4">
            {(settings.pages || []).map((p) => <li key={p.slug}><Link href={`/${p.slug}`} className="hover:text-white">{p.title}</Link></li>)}
            <li><a href="/rss.xml" className="hover:text-white">RSS</a></li>
            <li><a href="/sitemap.xml" className="hover:text-white">Sitemap</a></li>
            {social.map(([k, v]) => <li key={k}><a href={v} rel="noopener" className="capitalize hover:text-white">{k}</a></li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}
