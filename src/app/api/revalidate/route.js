import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';

// On-demand ISR webhook called by the backend after publish/edit.
export async function POST(req) {
  if (req.headers.get('x-revalidate-secret') !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ success: false, message: 'Invalid secret' }, { status: 401 });
  }
  const { paths = [], tags = [] } = await req.json().catch(() => ({}));
  tags.forEach((t) => revalidateTag(t));
  paths.forEach((p) => revalidatePath(p));
  ['/sitemap.xml', '/news-sitemap.xml', '/rss.xml'].forEach((p) => revalidatePath(p));
  return NextResponse.json({ success: true, message: 'Revalidated', data: { paths, tags } });
}
