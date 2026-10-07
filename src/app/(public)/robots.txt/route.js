import { xmlResponse } from '@/utils/xmlResponse';

export const revalidate = 300;

export function GET() {
  return xmlResponse('/public/robots', 'text/plain');
}
