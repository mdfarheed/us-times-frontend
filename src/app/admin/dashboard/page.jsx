'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { postService } from '@/services/postService';
import { seoService } from '@/services/seoService';
import { PageHeader, StatCard } from '@/components/admin/ui';
import { STATUS_STYLES } from '@/constants';
import { timeAgo } from '@/utils/format';
import { useAuth } from '@/context/AuthContext';

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [log, setLog] = useState([]);
  const [audit, setAudit] = useState(null);
  const staff = user.role !== 'author';

  useEffect(() => {
    postService.stats().then(setStats).catch(() => {});
    if (staff) { seoService.auditLog().then(setLog).catch(() => {}); seoService.audit().then(setAudit).catch(() => {}); }
  }, [staff]);

  const s = stats?.byStatus || {};
  return (
    <div data-testid="admin-dashboard">
      <PageHeader title={`Good day, ${user.name.split(' ')[0]}`} subtitle="Here’s what’s happening in the newsroom." actions={<Link href="/admin/posts/new" className="btn-primary" data-testid="dashboard-new-post">Write a story</Link>} />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <StatCard label="Published" value={s.published || 0} testId="stat-published" />
        <StatCard label="Drafts" value={s.draft || 0} testId="stat-drafts" />
        <StatCard label="In review" value={s.in_review || 0} testId="stat-review" />
        <StatCard label="Scheduled" value={s.scheduled || 0} testId="stat-scheduled" />
        <StatCard label="Total views" value={(stats?.views || 0).toLocaleString()} hint={`${(stats?.words || 0).toLocaleString()} words written`} testId="stat-views" />
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <section className="card lg:col-span-2" data-testid="dashboard-recent">
          <h2 className="border-b border-hairline px-5 py-4 font-serif text-lg font-bold">Recently updated</h2>
          <ul className="divide-y divide-hairline">
            {(stats?.recent || []).map((p) => (
              <li key={p._id} className="flex items-center justify-between gap-4 px-5 py-3">
                <div className="min-w-0">
                  <Link href={`/admin/posts/${p._id}/edit`} className="line-clamp-1 font-semibold hover:text-accent">{p.title}</Link>
                  <p className="text-xs text-muted">{p.category?.name} · {p.author?.name} · {timeAgo(p.updatedAt)}</p>
                </div>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${STATUS_STYLES[p.status]}`}>{p.status.replace('_', ' ')}</span>
              </li>
            ))}
          </ul>
        </section>
        <div className="space-y-8">
          {audit && (
            <Link href="/admin/seo/audit" className="card block p-5 transition-colors hover:border-accent" data-testid="dashboard-seo-score">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">SEO health</p>
              <p className={`mt-2 font-serif text-5xl font-extrabold ${audit.score >= 80 ? 'text-emerald-600' : audit.score >= 50 ? 'text-amber-500' : 'text-red-600'}`}>{audit.score}</p>
              <p className="mt-1 text-xs text-muted">{audit.totals.missingMeta} missing meta · {audit.totals.shortContent} short · {audit.totals.brokenLinks} broken links</p>
            </Link>
          )}
          {staff && (
            <section className="card" data-testid="dashboard-audit-log">
              <h2 className="border-b border-hairline px-5 py-4 font-serif text-lg font-bold">Activity log</h2>
              <ul className="max-h-80 divide-y divide-hairline overflow-y-auto text-sm">
                {log.map((l) => <li key={l._id} className="px-5 py-2"><span className="font-semibold">{l.userName || 'System'}</span> {l.action} {l.entity} <span className="text-muted">{l.details}</span><p className="text-xs text-muted">{timeAgo(l.createdAt)}</p></li>)}
                {!log.length && <li className="px-5 py-4 text-muted">No activity yet.</li>}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
