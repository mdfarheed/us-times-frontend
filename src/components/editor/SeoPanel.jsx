'use client';

import { useMemo } from 'react';
import { CircleCheck as CheckCircle2, CircleX as XCircle, Plus, Trash as Trash2 } from 'lucide-react';
import { Field, Toggle } from '@/components/admin/ui';
import { SerpPreview, SocialPreview } from '@/components/seo/SeoPreview';
import { analyzeSeo } from '@/utils/seoAnalyzer';
import { SCHEMA_TYPES, SITE_URL } from '@/constants';

const Count = ({ n, max }) => <span className={n > max ? 'text-red-600' : n > max * 0.85 ? 'text-amber-600' : 'text-muted'}>{n}/{max}</span>;
const TONES = { green: 'bg-emerald-500', amber: 'bg-amber-500', red: 'bg-red-500' };

export default function SeoPanel({ post, html, setSeo, url }) {
  const seo = post.seo || {};
  const result = useMemo(() => analyzeSeo({ title: post.title, metaTitle: seo.metaTitle, metaDescription: seo.metaDescription || '', slug: post.slug || '', keyword: seo.focusKeyword || '', html, featuredAlt: post.featuredImage?.alt, siteHost: SITE_URL.replace(/^https?:\/\//, '') }), [post, seo, html]);
  const faq = seo.faq || [];
  const setFaq = (i, k, v) => setSeo({ faq: faq.map((f, j) => (j === i ? { ...f, [k]: v } : f)) });

  return (
    <div className="space-y-6" data-testid="seo-panel">
      <div className="flex items-center gap-4 rounded-lg border border-hairline p-4">
        <div className={`flex h-14 w-14 items-center justify-center rounded-full font-serif text-xl font-extrabold text-white ${TONES[result.tone]}`} data-testid="seo-score">{result.score}</div>
        <div><p className="font-semibold">SEO score</p><p className="text-xs text-muted">{result.checks.filter((c) => c.pass).length} of {result.checks.length} checks passed</p></div>
      </div>
      <Field label="Focus keyword"><input className="input" value={seo.focusKeyword || ''} onChange={(e) => setSeo({ focusKeyword: e.target.value })} placeholder="e.g. federal reserve" data-testid="seo-focus-keyword" /></Field>
      <ul className="space-y-1.5 text-sm" data-testid="seo-checklist">
        {result.checks.map((c) => (
          <li key={c.id} className="flex items-start gap-2" data-testid={`seo-check-${c.id}`}>
            {c.pass ? <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-600" /> : <XCircle size={15} className="mt-0.5 shrink-0 text-red-500" />}
            <span className={c.pass ? '' : 'text-ink2'}>{c.label}</span>
          </li>
        ))}
      </ul>
      <Field label="SEO title" counter={<Count n={(seo.metaTitle || post.title || '').length} max={60} />}><input className="input" value={seo.metaTitle || ''} placeholder={post.title} onChange={(e) => setSeo({ metaTitle: e.target.value })} data-testid="seo-meta-title" /></Field>
      <Field label="Meta description" counter={<Count n={(seo.metaDescription || '').length} max={160} />}><textarea rows={3} className="input" value={seo.metaDescription || ''} onChange={(e) => setSeo({ metaDescription: e.target.value })} data-testid="seo-meta-description" /></Field>
      <SerpPreview title={seo.metaTitle || post.title || ''} description={seo.metaDescription || post.excerpt} path={url} />
      <Field label="OG / social title"><input className="input" value={seo.ogTitle || ''} placeholder={seo.metaTitle || post.title} onChange={(e) => setSeo({ ogTitle: e.target.value })} data-testid="seo-og-title" /></Field>
      <Field label="OG / social description"><textarea rows={2} className="input" value={seo.ogDescription || ''} onChange={(e) => setSeo({ ogDescription: e.target.value })} data-testid="seo-og-description" /></Field>
      <Field label="OG image URL" hint="Defaults to the featured image"><input className="input" value={seo.ogImage?.url || ''} onChange={(e) => setSeo({ ogImage: { url: e.target.value } })} data-testid="seo-og-image" /></Field>
      <SocialPreview title={seo.ogTitle || seo.metaTitle || post.title} description={seo.ogDescription || seo.metaDescription || post.excerpt} image={seo.ogImage?.url || post.featuredImage?.url} />
      <Field label="Twitter card"><select className="input" value={seo.twitterCard || 'summary_large_image'} onChange={(e) => setSeo({ twitterCard: e.target.value })} data-testid="seo-twitter-card"><option value="summary_large_image">Summary, large image</option><option value="summary">Summary</option></select></Field>
      <Field label="Canonical URL" hint="Leave blank to use the article URL"><input className="input" value={seo.canonicalUrl || ''} onChange={(e) => setSeo({ canonicalUrl: e.target.value })} placeholder={`${SITE_URL}${url}`} data-testid="seo-canonical" /></Field>
      <Field label="Schema type"><select className="input" value={seo.schemaType || 'NewsArticle'} onChange={(e) => setSeo({ schemaType: e.target.value })} data-testid="seo-schema-type">{SCHEMA_TYPES.map((s) => <option key={s}>{s}</option>)}</select></Field>
      <div className="rounded-md border border-hairline px-3 py-1">
        <Toggle label="noindex" checked={seo.noindex} onChange={(v) => setSeo({ noindex: v })} testId="seo-noindex" />
        <Toggle label="nofollow" checked={seo.nofollow} onChange={(v) => setSeo({ nofollow: v })} testId="seo-nofollow" />
      </div>
      <div data-testid="faq-builder">
        <div className="mb-2 flex items-center justify-between"><p className="label !mb-0">FAQ schema</p><button type="button" className="btn-ghost !px-2 !py-1 text-xs" onClick={() => setSeo({ faq: [...faq, { question: '', answer: '' }] })} data-testid="faq-add"><Plus size={12} /> Add</button></div>
        {faq.map((f, i) => (
          <div key={i} className="mb-2 space-y-1 rounded-md border border-hairline p-2">
            <div className="flex gap-1"><input className="input !py-1 text-sm" placeholder="Question" value={f.question} onChange={(e) => setFaq(i, 'question', e.target.value)} data-testid={`faq-q-${i}`} /><button type="button" onClick={() => setSeo({ faq: faq.filter((_, j) => j !== i) })} className="px-1 text-muted hover:text-red-600" aria-label="Remove FAQ"><Trash2 size={14} /></button></div>
            <textarea rows={2} className="input !py-1 text-sm" placeholder="Answer" value={f.answer} onChange={(e) => setFaq(i, 'answer', e.target.value)} data-testid={`faq-a-${i}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
