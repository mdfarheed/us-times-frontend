import { xmlResponse } from '@/utils/xmlResponse';

export const revalidate = 300;

// Sitemap index -> /sitemaps/posts-N.xml, categories, tags, authors, pages + Google News sitemap.
export function GET() {
  return xmlResponse('/public/sitemap/index');
}
