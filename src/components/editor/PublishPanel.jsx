'use client';

import { useEffect, useState } from 'react';
import { X, ImagePlus } from 'lucide-react';
import { Field, Toggle, CategorySelect } from '@/components/admin/ui';
import { tagService, userService } from '@/services/postService';
import { POST_STATUSES, POST_TYPES } from '@/constants';
import { slugify } from '@/utils/format';

function TagInput({ value, onChange }) {
  const [q, setQ] = useState('');
  const [all, setAll] = useState([]);
  useEffect(() => { tagService.list().then(setAll).catch(() => {}); }, []);
  const add = async (name) => {
    const existing = all.find((t) => t.name.toLowerCase() === name.toLowerCase());
    const tag = existing || await tagService.create({ name });
    if (!existing) setAll((a) => [...a, tag]);
    if (!value.find((t) => t._id === tag._id)) onChange([...value, tag]);
    setQ('');
  };
  const suggestions = q ? all.filter((t) => t.name.toLowerCase().includes(q.toLowerCase()) && !value.find((v) => v._id === t._id)).slice(0, 6) : [];
  return (
    <div data-testid="tag-input">
      <div className="flex flex-wrap gap-1">
        {value.map((t) => <span key={t._id} className="inline-flex items-center gap-1 rounded-full bg-subtle px-2 py-0.5 text-xs font-semibold">#{t.name}<button type="button" onClick={() => onChange(value.filter((x) => x._id !== t._id))} aria-label={`Remove ${t.name}`}><X size={11} /></button></span>)}
      </div>
      <input className="input mt-2" value={q} placeholder="Add tag, press Enter" onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && q.trim()) { e.preventDefault(); add(q.trim()); } }} data-testid="tag-input-field" />
      {suggestions.length > 0 && <div className="mt-1 rounded-md border border-hairline bg-card">{suggestions.map((t) => <button key={t._id} type="button" onClick={() => add(t.name)} className="block w-full px-3 py-1.5 text-left text-sm hover:bg-subtle">{t.name}</button>)}</div>}
    </div>
  );
}

const toLocal = (d) => (d ? new Date(new Date(d).getTime() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16) : '');

export default function PublishPanel({ post, set, flatCats, user, onPickFeatured }) {
  const [users, setUsers] = useState([]);
  const staff = user.role !== 'author';
  useEffect(() => { if (staff) userService.list().then(setUsers).catch(() => {}); }, [staff]);
  const img = post.featuredImage || {};
  const setImg = (a) => set({ featuredImage: { ...img, ...a } });

  return (
    <div className="space-y-5" data-testid="publish-panel">
      <Field label="Status">
        <select className="input" value={post.status} onChange={(e) => set({ status: e.target.value })} data-testid="publish-status-select">
          {POST_STATUSES.filter((s) => staff || ['draft', 'in_review', 'published', 'scheduled'].includes(s.value)).map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </Field>
      {post.status === 'scheduled' && <Field label="Publish at"><input type="datetime-local" className="input" value={toLocal(post.scheduledAt)} onChange={(e) => set({ scheduledAt: e.target.value ? new Date(e.target.value).toISOString() : null })} data-testid="publish-schedule-input" /></Field>}
      <Field label="Category"><CategorySelect flat={flatCats} value={post.category?._id || post.category} onChange={(v) => set({ category: v })} testId="publish-category-select" /></Field>
      <Field label="URL slug" hint={post.slug ? `/${flatCats.find((c) => c._id === (post.category?._id || post.category))?.path || '…'}/${post.slug}` : 'Generated from the title'}>
        <input className="input" value={post.slug || ''} onChange={(e) => set({ slug: slugify(e.target.value) })} data-testid="publish-slug-input" />
      </Field>
      <Field label="Tags"><TagInput value={post.tags || []} onChange={(tags) => set({ tags })} /></Field>
      <div>
        <p className="label">Featured image</p>
        {img.url ? (
          <div className="space-y-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.url} alt={img.alt} className="aspect-video w-full rounded object-cover" data-testid="featured-image-preview" />
            <input className="input text-sm" placeholder="Alt text (required)" value={img.alt || ''} onChange={(e) => setImg({ alt: e.target.value })} data-testid="featured-alt-input" />
            <input className="input text-sm" placeholder="Caption" value={img.caption || ''} onChange={(e) => setImg({ caption: e.target.value })} data-testid="featured-caption-input" />
            <input className="input text-sm" placeholder="Credit" value={img.credit || ''} onChange={(e) => setImg({ credit: e.target.value })} data-testid="featured-credit-input" />
            <div className="flex gap-2"><button type="button" className="btn-ghost flex-1 text-xs" onClick={onPickFeatured}>Replace</button><button type="button" className="btn-ghost text-xs" onClick={() => set({ featuredImage: {} })} data-testid="featured-remove">Remove</button></div>
          </div>
        ) : <button type="button" onClick={onPickFeatured} className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded border-2 border-dashed border-hairline text-sm text-muted hover:border-accent hover:text-accent" data-testid="featured-pick"><ImagePlus size={22} /> Set featured image</button>}
      </div>
      <Field label="Subtitle / dek"><textarea rows={2} className="input" value={post.subtitle || ''} onChange={(e) => set({ subtitle: e.target.value })} data-testid="publish-subtitle" /></Field>
      <Field label="Excerpt" hint="Auto-generated if empty"><textarea rows={3} className="input" value={post.excerpt || ''} onChange={(e) => set({ excerpt: e.target.value })} data-testid="publish-excerpt" /></Field>
      <Field label="Type"><select className="input capitalize" value={post.type} onChange={(e) => set({ type: e.target.value })} data-testid="publish-type">{POST_TYPES.map((t) => <option key={t}>{t}</option>)}</select></Field>
      {staff && users.length > 0 && <Field label="Author"><select className="input" value={post.author?._id || post.author || user._id} onChange={(e) => set({ author: e.target.value })} data-testid="publish-author">{users.map((u) => <option key={u._id} value={u._id}>{u.name}</option>)}</select></Field>}
      <div className="rounded-md border border-hairline px-3 py-1">
        <Toggle label="Featured" checked={post.isFeatured} onChange={(v) => set({ isFeatured: v })} testId="flag-featured" />
        <Toggle label="Breaking news" checked={post.isBreaking} onChange={(v) => set({ isBreaking: v })} testId="flag-breaking" />
        <Toggle label="Pinned" checked={post.isPinned} onChange={(v) => set({ isPinned: v })} testId="flag-pinned" />
      </div>
    </div>
  );
}
