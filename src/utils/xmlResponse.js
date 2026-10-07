import { rawText } from '@/services/api';

export const revalidate = 300;

// Proxies backend-generated XML/text with CDN-friendly caching.
export async function xmlResponse(path, type = 'application/xml') {
  const r = await rawText(path);
  if (!r.ok) return new Response('Not found', { status: 404 });
  return new Response(r.text, { headers: { 'Content-Type': `${type}; charset=utf-8`, 'Cache-Control': 'public, max-age=300, s-maxage=600, stale-while-revalidate=3600' } });
}
