'use client';

import { useCallback, useEffect, useState } from 'react';
import { PageHeader } from '@/components/admin/ui';
import { tagService } from '@/services/postService';
import { toast } from '@/components/common/Toast';

export default function TagsPage() {
  const [tags, setTags] = useState([]);
  const [name, setName] = useState('');
  const [editing, setEditing] = useState(null);
  const load = useCallback(() => tagService.list().then(setTags).catch((e) => toast.error(e.message)), []);
  useEffect(() => { load(); }, [load]);

  const add = async (e) => { e.preventDefault(); if (!name.trim()) return; await tagService.create({ name }).catch((er) => toast.error(er.message)); setName(''); load(); };
  const save = async () => { await tagService.update(editing._id, { name: editing.name, description: editing.description, seo: { metaTitle: editing.seo?.metaTitle || '', metaDescription: editing.seo?.metaDescription || '', noindex: !!editing.seo?.noindex } }).then(() => toast.success('Tag saved')).catch((er) => toast.error(er.message)); setEditing(null); load(); };
  const remove = async (t) => { if (window.confirm(`Delete #${t.name}?`)) { await tagService.remove(t._id).catch((er) => toast.error(er.message)); load(); } };

  return (
    <div data-testid="admin-tags-page">
      <PageHeader title="Tags" subtitle="Tag pages with fewer than 3 posts are automatically noindexed." />
      <form onSubmit={add} className="mb-6 flex max-w-md gap-2"><input className="input" placeholder="New tag name" value={name} onChange={(e) => setName(e.target.value)} data-testid="tag-name-input" /><button className="btn-primary" type="submit" data-testid="tag-add-btn">Add</button></form>
      <div className="card divide-y divide-hairline">
        {tags.map((t) => (
          <div key={t._id} className="flex flex-wrap items-center gap-3 px-4 py-3" data-testid={`tag-row-${t.slug}`}>
            {editing?._id === t._id ? (
              <div className="grid w-full gap-2 sm:grid-cols-4">
                <input className="input" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} data-testid="tag-edit-name" />
                <input className="input" placeholder="SEO title" value={editing.seo?.metaTitle || ''} onChange={(e) => setEditing({ ...editing, seo: { ...editing.seo, metaTitle: e.target.value } })} />
                <input className="input" placeholder="Meta description" value={editing.seo?.metaDescription || ''} onChange={(e) => setEditing({ ...editing, seo: { ...editing.seo, metaDescription: e.target.value } })} />
                <div className="flex gap-2"><button type="button" className="btn-primary" onClick={save} data-testid="tag-save-btn">Save</button><button type="button" className="btn-ghost" onClick={() => setEditing(null)}>Cancel</button></div>
              </div>
            ) : (
              <>
                <span className="font-semibold">#{t.name}</span><a href={`/tag/${t.slug}`} target="_blank" rel="noreferrer" className="font-mono text-xs text-muted hover:text-accent">/tag/{t.slug}</a>
                <span className="ml-auto text-xs text-muted">{t.postCount} posts{t.postCount < 3 && ' · noindex'}</span>
                <button type="button" className="btn-ghost !py-1 text-xs" onClick={() => setEditing(t)} data-testid={`tag-edit-${t.slug}`}>Edit</button>
                <button type="button" className="btn-ghost !py-1 text-xs !text-red-600" onClick={() => remove(t)} data-testid={`tag-delete-${t.slug}`}>Delete</button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
