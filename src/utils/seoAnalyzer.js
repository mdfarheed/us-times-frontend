const strip = (html = '') => html.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

// Live SEO checklist + score used by the editor's SEO panel.
export function analyzeSeo({ title = '', metaTitle = '', metaDescription = '', slug = '', keyword = '', html = '', featuredAlt = '', siteHost = '' }) {
  const kw = keyword.trim().toLowerCase();
  const text = strip(html);
  const words = text ? text.split(' ').length : 0;
  const firstPara = strip((html.match(/<p[^>]*>([\s\S]*?)<\/p>/i) || [])[1] || '').toLowerCase();
  const headings = [...html.matchAll(/<h[2-4][^>]*>([\s\S]*?)<\/h[2-4]>/gi)].map((m) => strip(m[1]).toLowerCase());
  const imgs = html.match(/<img[^>]*>/gi) || [];
  const imgsNoAlt = imgs.filter((t) => !/alt="[^"]+"/.test(t)).length;
  const hrefs = [...html.matchAll(/href="([^"]+)"/gi)].map((m) => m[1]);
  const internal = hrefs.filter((h) => h.startsWith('/') || (siteHost && h.includes(siteHost))).length;
  const external = hrefs.length - internal;
  const occurrences = kw ? (text.toLowerCase().match(new RegExp(kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length : 0;
  const density = words ? (occurrences * kw.split(' ').length * 100) / words : 0;
  const sentences = text.split(/[.!?]+\s/).filter(Boolean);
  const avgSentence = sentences.length ? words / sentences.length : 0;
  const mt = metaTitle || title;

  const checks = [
    { id: 'kw-set', label: 'Focus keyword set', pass: !!kw },
    { id: 'kw-title', label: 'Keyword in SEO title', pass: !!kw && mt.toLowerCase().includes(kw) },
    { id: 'kw-slug', label: 'Keyword in URL slug', pass: !!kw && slug.includes(kw.replace(/\s+/g, '-')) },
    { id: 'kw-intro', label: 'Keyword in first paragraph', pass: !!kw && firstPara.includes(kw) },
    { id: 'kw-heading', label: 'Keyword in a subheading', pass: !!kw && headings.some((h) => h.includes(kw)) },
    { id: 'kw-meta', label: 'Keyword in meta description', pass: !!kw && metaDescription.toLowerCase().includes(kw) },
    { id: 'kw-density', label: `Keyword density ${density.toFixed(1)}% (aim 0.5–2.5%)`, pass: density >= 0.5 && density <= 2.5 },
    { id: 'title-len', label: `SEO title length ${mt.length}/60`, pass: mt.length >= 30 && mt.length <= 60 },
    { id: 'meta-len', label: `Meta description ${metaDescription.length}/160`, pass: metaDescription.length >= 70 && metaDescription.length <= 160 },
    { id: 'alt', label: imgsNoAlt || !featuredAlt ? `Images missing alt text (${imgsNoAlt + (featuredAlt ? 0 : 1)})` : 'All images have alt text', pass: !imgsNoAlt && !!featuredAlt },
    { id: 'internal', label: `Internal links: ${internal}`, pass: internal >= 1 },
    { id: 'external', label: `External links: ${external}`, pass: external >= 1 },
    { id: 'length', label: `Content length: ${words} words (aim 300+)`, pass: words >= 300 },
    { id: 'readability', label: `Readability: ${avgSentence.toFixed(0)} words/sentence (aim < 22)`, pass: avgSentence > 0 && avgSentence < 22 },
  ];
  const score = Math.round((checks.filter((c) => c.pass).length / checks.length) * 100);
  return { checks, score, words, tone: score >= 75 ? 'green' : score >= 45 ? 'amber' : 'red' };
}
