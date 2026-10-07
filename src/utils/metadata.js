// Converts the backend `seo` object into a Next.js Metadata object.
export function toMetadata(seo) {
  if (!seo) return {};
  return {
    title: { absolute: seo.title },
    description: seo.description,
    alternates: { canonical: seo.canonical },
    robots: { index: seo.robots?.index !== false, follow: seo.robots?.follow !== false, 'max-image-preview': 'large' },
    openGraph: { ...seo.openGraph, images: seo.openGraph?.images },
    twitter: seo.twitter,
    other: { ...(seo.prev ? { 'prev-page': seo.prev } : {}), ...(seo.next ? { 'next-page': seo.next } : {}) },
  };
}
