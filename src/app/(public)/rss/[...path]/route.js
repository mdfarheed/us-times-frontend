import { xmlResponse } from '@/utils/xmlResponse';

export const revalidate = 300;

// /rss/category/<path...> and /rss/author/<slug>
export async function GET(req, { params }) {
  const { path } = await params;
  const [kind, ...rest] = path;
  if (kind === 'category' && rest.length) return xmlResponse(`/public/rss/category/${rest.join('/')}`, 'application/rss+xml');
  if (kind === 'author' && rest.length === 1) return xmlResponse(`/public/rss/author/${rest[0]}`, 'application/rss+xml');
  return new Response('Not found', { status: 404 });
}
