'use client';

import { useCallback, useEffect, useState } from 'react';
import CategoryTree from '@/components/admin/CategoryTree';
import Modal from '@/components/common/Modal';
import { PageHeader, Field, Toggle, CategorySelect } from '@/components/admin/ui';
import { categoryService, flattenTree } from '@/services/categoryService';
import { postService } from '@/services/postService';
import { toast } from '@/components/common/Toast';
import { slugify } from '@/utils/format';

const BLANK = { name: '', slug: '', description: '', parent: null, color: '', isActive: true, showInMenu: true, seo: {} };

export default function CategoriesPage() {
  const [tree, setTree] = useState([]);
  const [form, setForm] = useState(null);
  const [moveTarget, setMoveTarget] = useState('');
  const load = useCallback(() => categoryService.tree().then(setTree).catch((e) => toast.error(e.message)), []);
  useEffect(() => { load(); }, [load]);
  const flat = flattenTree(tree);

  const save = async () => {
    const { _id, name, slug, description, parent, color, isActive, showInMenu, seo } = form;
    const body = { name, slug: slug || undefined, description, parent: parent || null, color, isActive, showInMenu, seo: { metaTitle: seo?.metaTitle || '', metaDescription: seo?.metaDescription || '', canonicalUrl: seo?.canonicalUrl || '', noindex: !!seo?.noindex } };
    try {
      if (_id) await categoryService.update(_id, body); else await categoryService.create(body);
      toast.success(_id ? 'Category updated (301 redirects created if the URL changed)' : 'Category created');
      setForm(null); load();
    } catch (e) { toast.error(e.message); }
  };

  const move = async (id, parent, position) => {
    try { await categoryService.move(id, parent, position); toast.success('Moved — URLs and redirects updated'); load(); } catch (e) { toast.error(e.message); }
  };

  const remove = async (node) => {
    if (!window.confirm(`Delete “${node.name}”?`)) return;
    try { await categoryService.remove(node._id); toast.success('Deleted'); load(); } catch (e) { toast.error(e.message); }
  };

  const movePosts = async () => {
    const { data } = await postService.list({ category: form._id, limit: 100 });
    const ids = data.filter((p) => (p.category?._id) === form._id).map((p) => p._id);
    if (!ids.length) return toast.info('No posts directly in this category');
    const r = await postService.bulk('move', ids, moveTarget);
    toast.success(`Moved ${r.ok} posts`); load();
    return null;
  };

  const s = (patch) => setForm({ ...form, ...patch });
  return (
    <div data-testid="admin-categories-page">
      <PageHeader title="Categories" subtitle="Drag rows to reorder or nest. Unlimited depth; URLs follow the hierarchy." actions={<button type="button" className="btn-primary" onClick={() => setForm(BLANK)} data-testid="cat-new-btn">New category</button>} />
      <CategoryTree tree={tree} onMove={move} onEdit={(n) => setForm({ ...n, parent: n.parent })} onAdd={(n) => setForm({ ...BLANK, parent: n._id, color: n.color })} onDelete={remove} />
      <Modal open={!!form} onClose={() => setForm(null)} title={form?._id ? `Edit ${form.name}` : 'New category'} testId="category-modal"
        footer={<><button type="button" className="btn-ghost" onClick={() => setForm(null)}>Cancel</button><button type="button" className="btn-primary" onClick={save} data-testid="cat-save-btn">Save</button></>}>
        {form && (
          <div className="space-y-4">
            <Field label="Name"><input className="input" value={form.name} onChange={(e) => s({ name: e.target.value, ...(form._id ? {} : { slug: slugify(e.target.value) }) })} data-testid="cat-name-input" /></Field>
            <Field label="Slug" hint="Unique among siblings. Changing it creates 301 redirects."><input className="input" value={form.slug} onChange={(e) => s({ slug: slugify(e.target.value) })} data-testid="cat-slug-input" /></Field>
            <Field label="Parent"><CategorySelect flat={flat} value={form.parent} exclude={form._id} onChange={(v) => s({ parent: v })} placeholder="— Top level —" testId="cat-parent-select" /></Field>
            <Field label="Description"><textarea rows={2} className="input" value={form.description} onChange={(e) => s({ description: e.target.value })} data-testid="cat-description-input" /></Field>
            <Field label="Accent colour"><input type="color" className="h-9 w-16 rounded border border-hairline" value={form.color || '#111827'} onChange={(e) => s({ color: e.target.value })} data-testid="cat-color-input" /></Field>
            <div className="rounded-md border border-hairline px-3 py-1"><Toggle label="Active" checked={form.isActive} onChange={(v) => s({ isActive: v })} testId="cat-active-toggle" /><Toggle label="Show in menu" checked={form.showInMenu} onChange={(v) => s({ showInMenu: v })} testId="cat-menu-toggle" /><Toggle label="noindex" checked={form.seo?.noindex} onChange={(v) => s({ seo: { ...form.seo, noindex: v } })} testId="cat-noindex-toggle" /></div>
            <Field label="SEO title"><input className="input" value={form.seo?.metaTitle || ''} onChange={(e) => s({ seo: { ...form.seo, metaTitle: e.target.value } })} data-testid="cat-seo-title" /></Field>
            <Field label="Meta description"><textarea rows={2} className="input" value={form.seo?.metaDescription || ''} onChange={(e) => s({ seo: { ...form.seo, metaDescription: e.target.value } })} data-testid="cat-seo-description" /></Field>
            <Field label="Canonical URL"><input className="input" value={form.seo?.canonicalUrl || ''} onChange={(e) => s({ seo: { ...form.seo, canonicalUrl: e.target.value } })} data-testid="cat-seo-canonical" /></Field>
            {form._id && form.postCount > 0 && (
              <div className="rounded-md border border-hairline p-3">
                <p className="label">Bulk move this category’s posts</p>
                <div className="flex gap-2"><CategorySelect flat={flat} value={moveTarget} exclude={form._id} onChange={(v) => setMoveTarget(v || '')} placeholder="Target category" testId="cat-bulk-move-select" /><button type="button" className="btn-ghost" disabled={!moveTarget} onClick={movePosts} data-testid="cat-bulk-move-btn">Move</button></div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
