import { xmlResponse } from '@/utils/xmlResponse';

export const revalidate = 120;

export function GET() {
  return xmlResponse('/public/sitemap/news');
}
