'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { PageHeader, CategorySelect } from '@/components/admin/ui';
import { postService } from '@/services/postService';
import { categoryService, flattenTree } from '@/services/categoryService';
import { toast } from '@/components/common/Toast';
import { POST_STATUSES, STATUS_STYLES } from '@/constants';
import { formatDate } from '@/utils/format';
import { useAuth } from '@/context/AuthContext';

export default function PostsPage() {
  const { user } = useAuth();
  const [filters, setFilters] = useState({ status: '', category: '', search: '', page: 1 });
  const [data, setData] = useState({ data: [], meta: { page: 1, pages: 1, total: 0 } });
  const [cats, setCats] = useState([]);
  const [sel, setSel] = useState([]);
  const [moveTo, setMoveTo] = useState('');
  const staff = user.role !== 'author';

  const load = useCallback(() => postService.list({ ...filters, limit: 20 }).then(setData).catch((e) => toast.error(e.message)), [filters]);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { categoryService.tree().then((t) => setCats(flattenTree(t))).catch(() => {}); }, []);

  const bulk = async (action) => {
    if (action === 'delete' && !window.confirm(`Delete ${sel.length} posts?`)) return;
    const r = await postService.bulk(action, sel, moveTo || undefined).catch((e) => toast.error(e.message));
    if (r) toast.success(`${r.ok} updated${r.failed.length ? `, ${r.failed.length} failed` : ''}`);
    setSel([]); load();
  };
  const f = (patch) => setFilters({ ...filters, ...patch, page: patch.page || 1 });
  const rows = data.data;

  return (
    <div data-testid="admin-posts-page">
      <PageHeader title="Posts" subtitle={`${data.meta.total} stories`} actions={<Link href="/admin/posts/new" className="btn-primary" data-testid="posts-new-btn">New post</Link>} />
      <div className="mb-4 grid gap-2 sm:grid-cols-4">
        <input className="input" placeholder="Search titles…" value={filters.search} onChange={(e) => f({ search: e.target.value })} data-testid="posts-search" />
        <select className="input" value={filters.status} onChange={(e) => f({ status: e.target.value })} data-testid="posts-status-filter"><option value="">All statuses</option>{POST_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}</select>
        <CategorySelect flat={cats} value={filters.category} onChange={(v) => f({ category: v || '' })} placeholder="All categories" testId="posts-category-filter" />
      </div>
      {staff && sel.length > 0 && (
        <div className="mb-4 flex flex-wrap items-center gap-2 rounded-md border border-hairline bg-card p-3 text-sm" data-testid="bulk-bar">
          <span className="font-semibold">{sel.length} selected</span>
          <button type="button" className="btn-ghost" onClick={() => bulk('publish')} data-testid="bulk-publish">Publish</button>
          <button type="button" className="btn-ghost" onClick={() => bulk('unpublish')} data-testid="bulk-unpublish">Unpublish</button>
          <button type="button" className="btn-ghost" onClick={() => bulk('archive')} data-testid="bulk-archive">Archive</button>
          <div className="flex gap-1"><CategorySelect flat={cats} value={moveTo} onChange={(v) => setMoveTo(v || '')} placeholder="Move to…" testId="bulk-move-select" /><button type="button" className="btn-ghost" disabled={!moveTo} onClick={() => bulk('move')} data-testid="bulk-move">Move</button></div>
          <button type="button" className="btn-ghost !text-red-600" onClick={() => bulk('delete')} data-testid="bulk-delete">Delete</button>
        </div>
      )}
      <div className="card overflow-x-auto">
        <table className="w-full text-sm" data-testid="posts-table">
          <thead className="border-b border-hairline text-left text-xs uppercase tracking-wider text-muted">
            <tr>
              {staff && <th className="w-10 p-3"><input type="checkbox" aria-label="Select all" checked={rows.length > 0 && sel.length === rows.length} onChange={(e) => setSel(e.target.checked ? rows.map((r) => r._id) : [])} data-testid="posts-select-all" /></th>}
              <th className="p-3">Title</th><th className="p-3">Category</th><th className="p-3">Author</th><th className="p-3">Status</th><th className="p-3">Date</th><th className="p-3">Views</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {rows.map((p) => (
              <tr key={p._id} className="hover:bg-subtle/50" data-testid={`post-row-${p._id}`}>
                {staff && <td className="p-3"><input type="checkbox" aria-label={`Select ${p.title}`} checked={sel.includes(p._id)} onChange={(e) => setSel(e.target.checked ? [...sel, p._id] : sel.filter((x) => x !== p._id))} /></td>}
                <td className="max-w-md p-3"><Link href={`/admin/posts/${p._id}/edit`} className="line-clamp-2 font-semibold hover:text-accent" data-testid={`post-edit-link-${p._id}`}>{p.title}</Link><span className="flex gap-1 text-[10px] uppercase text-muted">{p.isBreaking && <b className="text-accent">Breaking</b>}{p.isFeatured && <b>Featured</b>}{p.isPinned && <b>Pinned</b>}</span></td>
                <td className="p-3 text-ink2">{p.category?.path}</td>
                <td className="p-3 text-ink2">{p.author?.name}</td>
                <td className="p-3"><span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${STATUS_STYLES[p.status]}`}>{p.status.replace('_', ' ')}</span></td>
                <td className="p-3 text-ink2">{formatDate(p.publishedAt || p.updatedAt)}</td>
                <td className="p-3 text-ink2">{p.views?.toLocaleString()}</td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={7} className="p-10 text-center text-muted">No posts match.</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex items-center justify-between text-sm">
        <button type="button" className="btn-ghost" disabled={data.meta.page <= 1} onClick={() => f({ page: data.meta.page - 1 })} data-testid="posts-prev">← Prev</button>
        <span className="text-muted">Page {data.meta.page} of {data.meta.pages}</span>
        <button type="button" className="btn-ghost" disabled={data.meta.page >= data.meta.pages} onClick={() => f({ page: data.meta.page + 1 })} data-testid="posts-next">Next →</button>
      </div>
    </div>
  );
}
