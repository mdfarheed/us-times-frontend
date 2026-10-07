import { xmlResponse } from '@/utils/xmlResponse';

export const revalidate = 300;

export function GET() {
  return xmlResponse('/public/rss/global', 'application/rss+xml');
}
