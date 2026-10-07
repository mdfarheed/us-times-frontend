import { xmlResponse } from '@/utils/xmlResponse';

export const revalidate = 300;

export async function GET(req, { params }) {
  const { file } = await params;
  const name = file.replace(/\.xml$/, '');
  if (!/^(posts-\d+|categories|tags|authors|pages)$/.test(name)) return new Response('Not found', { status: 404 });
  return xmlResponse(`/public/sitemap/${name}`);
}
