import { NextResponse } from 'next/server';

const API = process.env.API_INTERNAL_URL;
let cache = { at: 0, map: {} };

async function getRedirects() {
  if (Date.now() - cache.at < 10000) return cache.map;
  try {
    const res = await fetch(`${API}/api/public/redirects`, { cache: 'no-store' });
    const json = await res.json();
    cache = { at: Date.now(), map: json.data || {} };
  } catch {
    cache.at = Date.now();
  }
  return cache.map;
}

// Edge layer: trailing-slash canonicalisation, redirect manager lookups, and static-friendly pagination.
export async function middleware(req) {
  const url = req.nextUrl;
  const { pathname } = url;

  if (pathname.length > 1 && pathname.endsWith('/')) {
    return NextResponse.redirect(new URL(pathname.replace(/\/+$/, '') + url.search, req.url), 301);
  }

  const map = await getRedirects();
  const hit = map[pathname.toLowerCase()];
  if (hit) {
    const [toPath, status] = hit;
    fetch(`${API}/api/public/redirects/hit`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ path: pathname }) }).catch(() => {});
    const dest = /^https?:\/\//.test(toPath) ? toPath : new URL(toPath, url.origin);
    return NextResponse.redirect(dest, status);
  }

  const page = url.searchParams.get('page');
  if (page && !pathname.startsWith('/search')) {
    const n = parseInt(page, 10);
    const clean = url.clone();
    clean.searchParams.delete('page');
    if (!n || n <= 1) return NextResponse.redirect(clean, 301);
    clean.pathname = `${pathname}/__page/${n}`;
    return NextResponse.rewrite(clean);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next|admin|favicon.ico|.*\\.(?:xml|txt|png|jpg|svg|ico|webp)$).*)'],
};
