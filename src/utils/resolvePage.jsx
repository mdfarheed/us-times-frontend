import { notFound, permanentRedirect } from 'next/navigation';
import { resolvePath } from '@/services/publicService';
import { toMetadata } from '@/utils/metadata';
import CategoryView from '@/components/views/CategoryView';
import ArticleView from '@/components/views/ArticleView';
import StaticPageView from '@/components/views/StaticPageView';

// Supports unlimited nesting: /a, /a/b, /a/b/c ... and middleware-rewritten /a/b/__page/2.
export function parseSegments(segments) {
  const segs = [...segments];
  let page = 1;
  if (segs.length >= 2 && segs[segs.length - 2] === '__page') {
    page = parseInt(segs.pop(), 10) || 1;
    segs.pop();
  }
  return { path: segs.map(decodeURIComponent).join('/'), page };
}

export async function metadataFor(segments) {
  const { path, page } = parseSegments(segments);
  const data = await resolvePath(path, page);
  if (!data || data.type === 'redirect') return {};
  return toMetadata(data.seo);
}

export async function renderPath(segments) {
  const { path, page } = parseSegments(segments);
  const data = await resolvePath(path, page);
  if (!data) notFound();
  if (data.type === 'redirect') permanentRedirect(data.to);
  if (data.type === 'post') return <ArticleView data={data} />;
  if (data.type === 'page') return <StaticPageView data={data} />;
  return <CategoryView data={data} />;
}
