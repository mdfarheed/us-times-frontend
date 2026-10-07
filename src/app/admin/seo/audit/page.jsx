'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { PageHeader, StatCard } from '@/components/admin/ui';
import { seoService } from '@/services/seoService';

function IssueTable({ title, rows, extra, testId }) {
  return (
    <section className="card" data-testid={testId}>
      <h2 className="flex justify-between border-b border-hairline px-5 py-3 font-serif text-lg font-bold">{title}<span className="font-mono text-sm text-muted">{rows.length}</span></h2>
      <ul className="max-h-72 divide-y divide-hairline overflow-y-auto text-sm">
        {rows.map((r, i) => <li key={`${r._id}-${i}`} className="flex justify-between gap-3 px-5 py-2"><Link href={`/admin/posts/${r._id}/edit`} className="line-clamp-1 hover:text-accent">{r.title}</Link><span className="shrink-0 text-xs text-muted">{extra?.(r)}</span></li>)}
        {!rows.length && <li className="px-5 py-4 text-emerald-600">No issues found.</li>}
      </ul>
    </section>
  );
}

export default function AuditPage() {
  const [a, setA] = useState(null);
  useEffect(() => { seoService.audit().then(setA).catch(() => {}); }, []);
  if (!a) return <p className="text-muted">Running audit…</p>;
  const tone = a.score >= 80 ? 'text-emerald-600' : a.score >= 50 ? 'text-amber-500' : 'text-red-600';
  return (
    <div data-testid="admin-audit-page">
      <PageHeader title="SEO audit" subtitle={`${a.totals.posts} posts scanned`} />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-6">
        <div className="card col-span-2 flex items-center gap-4 p-5"><span className={`font-serif text-6xl font-extrabold ${tone}`} data-testid="audit-score">{a.score}</span><span className="text-sm text-muted">Overall SEO health score</span></div>
        <StatCard label="Missing meta" value={a.totals.missingMeta} />
        <StatCard label="Missing alt" value={a.totals.missingAlt} />
        <StatCard label="Short content" value={a.totals.shortContent} />
        <StatCard label="Broken links" value={a.totals.brokenLinks} />
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <IssueTable title="Missing meta description" rows={a.missingMeta} extra={(r) => r.status} testId="audit-missing-meta" />
        <IssueTable title="Missing image alt text" rows={a.missingAlt} extra={(r) => `${r.count} images`} testId="audit-missing-alt" />
        <IssueTable title="Short content (< 300 words)" rows={a.shortContent} extra={(r) => `${r.wordCount} words`} testId="audit-short" />
        <IssueTable title="Broken internal links" rows={a.brokenLinks} extra={(r) => r.href} testId="audit-broken" />
        <IssueTable title="Duplicate titles" rows={a.duplicateTitles.flat()} extra={(r) => r.status} testId="audit-duplicates" />
      </div>
    </div>
  );
}
