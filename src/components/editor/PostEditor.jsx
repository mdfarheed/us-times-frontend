'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Eye, ClockArrowUp as History, Maximize2, Minimize2, ExternalLink } from 'lucide-react';
import TipTapEditor from './TipTapEditor';
import PublishPanel from './PublishPanel';
import SeoPanel from './SeoPanel';
import MediaPicker from './MediaPicker';
import { RevisionsModal, PreviewModal } from './EditorModals';
import ThemeToggle from '@/components/layout/ThemeToggle';
import { toast } from '@/components/common/Toast';
import { postService } from '@/services/postService';
import { categoryService, flattenTree } from '@/services/categoryService';
import { useAuth } from '@/context/AuthContext';
import useAutosave from '@/hooks/useAutosave';
import { STATUS_STYLES } from '@/constants';
import { slugify } from '@/utils/format';

const EMPTY = { title: '', slug: '', subtitle: '', excerpt: '', status: 'draft', type: 'news', tags: [], featuredImage: {}, seo: { schemaType: 'NewsArticle', faq: [] }, isFeatured: false, isBreaking: false, isPinned: false };

function toPayload(p, html, json) {
  return {
    title: p.title, slug: p.slug || undefined, subtitle: p.subtitle || '', excerpt: p.excerpt || '', content: html, contentJson: json,
    featuredImage: p.featuredImage || {}, category: p.category?._id || p.category, tags: (p.tags || []).map((t) => t._id || t), type: p.type,
    isFeatured: !!p.isFeatured, isBreaking: !!p.isBreaking, isPinned: !!p.isPinned, seo: p.seo || {}, author: p.author?._id || p.author || undefined,
    scheduledAt: p.scheduledAt || null,
  };
}

export default function PostEditor({ initial }) {
  const { user } = useAuth();
  const [post, setPost] = useState(initial || EMPTY);
  const [html, setHtml] = useState(initial?.content || '');
  const jsonRef = useRef(initial?.contentJson || null);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState(null);
  const [counts, setCounts] = useState({ words: 0, chars: 0 });
  const [tab, setTab] = useState('publish');
  const [flatCats, setFlatCats] = useState([]);
  const [full, setFull] = useState(false);
  const [modal, setModal] = useState(null);
  const slugTouched = useRef(!!initial?.slug);

  useEffect(() => { categoryService.tree().then((t) => setFlatCats(flattenTree(t))).catch(() => {}); }, []);

  const set = (patch) => {
    if ('slug' in patch) slugTouched.current = true;
    setPost((p) => ({ ...p, ...patch }));
    setDirty(true);
  };
  const setSeo = (patch) => set({ seo: { ...post.seo, ...patch } });

  const onEditorUpdate = useCallback((e) => {
    setHtml(e.getHTML());
    jsonRef.current = e.getJSON();
    setCounts({ words: e.storage.characterCount.words(), chars: e.storage.characterCount.characters() });
    setDirty(true);
  }, []);

  const save = useCallback(async ({ status, autosave = false } = {}) => {
    if (saving) return;
    if (!post.title?.trim() || !(post.category?._id || post.category)) {
      if (!autosave) toast.error('Add a title and choose a category first');
      return;
    }
    setSaving(true);
    try {
      const payload = toPayload(post, html, jsonRef.current);
      if (status) payload.status = status;
      else if (!autosave) payload.status = post.status;
      const saved = post._id ? await postService.update(post._id, payload, autosave) : await postService.create(payload);
      if (!post._id) window.history.replaceState(null, '', `/admin/posts/${saved._id}/edit`);
      setPost((p) => ({ ...p, _id: saved._id, slug: saved.slug, status: saved.status, url: saved.url, publishedAt: saved.publishedAt, scheduledAt: saved.scheduledAt }));
      setDirty(false);
      setSavedAt(new Date());
      if (!autosave) toast.success(saved.status === 'published' ? 'Published — sitemap, RSS and pages refreshed' : `Saved as ${saved.status.replace('_', ' ')}`);
    } catch (e) {
      toast.error(e.message);
    } finally { setSaving(false); }
  }, [post, html, saving]);

  useAutosave(dirty, () => save({ autosave: true }));

  const catPath = flatCats.find((c) => c._id === (post.category?._id || post.category))?.path || 'section';
  const url = `/${catPath}/${post.slug || slugify(post.title) || 'story'}`;
  const readMins = Math.max(1, Math.round(counts.words / 230));
  const primary = useMemo(() => {
    if (user.role === 'author') return { label: 'Submit for review', status: 'in_review' };
    if (post.status === 'scheduled') return { label: 'Schedule', status: 'scheduled' };
    return { label: post.status === 'published' ? 'Update' : 'Publish', status: 'published' };
  }, [user.role, post.status]);

  return (
    <div className={full ? 'fixed inset-0 z-[90] overflow-y-auto bg-paper' : ''} data-testid="post-editor">
      <div className="sticky top-0 z-40 flex flex-wrap items-center gap-3 border-b border-hairline bg-card px-4 py-2">
        <Link href="/admin/posts" className="btn-ghost !px-2" aria-label="Back to posts" data-testid="editor-back"><ArrowLeft size={16} /></Link>
        <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize ${STATUS_STYLES[post.status]}`} data-testid="editor-status-badge">{post.status.replace('_', ' ')}</span>
        <span className="text-xs text-muted" data-testid="editor-save-state">{saving ? 'Saving…' : dirty ? 'Unsaved changes' : savedAt ? `Saved ${savedAt.toLocaleTimeString()}` : 'All changes saved'}</span>
        <span className="hidden font-mono text-[11px] text-muted md:inline" data-testid="editor-counts">{counts.words} words · {counts.chars} chars · {readMins} min read</span>
        <div className="ml-auto flex items-center gap-1.5">
          {post.status === 'published' && post.url && <a href={post.url} target="_blank" rel="noreferrer" className="btn-ghost !px-2" aria-label="View live" data-testid="editor-view-live"><ExternalLink size={15} /></a>}
          <button type="button" className="btn-ghost !px-2" onClick={() => setModal('preview')} aria-label="Preview" data-testid="editor-preview-btn"><Eye size={15} /></button>
          <button type="button" className="btn-ghost !px-2" onClick={() => setModal('revisions')} disabled={!post._id} aria-label="Revisions" data-testid="editor-revisions-btn"><History size={15} /></button>
          <button type="button" className="btn-ghost !px-2" onClick={() => setFull(!full)} aria-label="Toggle distraction-free mode" data-testid="editor-fullscreen-btn">{full ? <Minimize2 size={15} /> : <Maximize2 size={15} />}</button>
          <ThemeToggle />
          <button type="button" className="btn-ghost" onClick={() => save({ status: post.status === 'published' ? undefined : 'draft' })} disabled={saving} data-testid="editor-save-draft">{post.status === 'published' ? 'Save' : 'Save draft'}</button>
          <button type="button" className="btn-primary" onClick={() => save({ status: primary.status })} disabled={saving} data-testid="editor-publish-btn">{primary.label}</button>
        </div>
      </div>

      <div className={`grid ${full ? '' : 'lg:grid-cols-[1fr_380px]'}`}>
        <div className="min-w-0">
          <div className="mx-auto max-w-[760px] px-4 pt-10 sm:px-8">
            <textarea rows={1} value={post.title} placeholder="Headline" onChange={(e) => set({ title: e.target.value })}
              onInput={(e) => { e.target.style.height = 'auto'; e.target.style.height = `${e.target.scrollHeight}px`; }}
              style={{ fieldSizing: 'content' }} className="w-full resize-none overflow-hidden bg-transparent font-serif text-4xl font-extrabold leading-tight outline-none placeholder:text-muted/50 sm:text-5xl" data-testid="editor-title-input" />
            <input value={post.subtitle || ''} placeholder="Add a subtitle (dek)…" onChange={(e) => set({ subtitle: e.target.value })} className="mt-3 w-full bg-transparent text-xl text-ink2 outline-none placeholder:text-muted/50" data-testid="editor-subtitle-input" />
          </div>
          <TipTapEditor initialContent={initial?.contentJson || initial?.content || ''} onUpdate={onEditorUpdate} onReady={(e) => setCounts({ words: e.storage.characterCount.words(), chars: e.storage.characterCount.characters() })} />
        </div>
        {!full && (
          <aside className="border-l border-hairline bg-card lg:sticky lg:top-[49px] lg:h-[calc(100vh-49px)] lg:overflow-y-auto" data-testid="editor-sidebar">
            <div className="sticky top-0 z-10 flex border-b border-hairline bg-card">
              {['publish', 'seo'].map((t) => <button key={t} type="button" onClick={() => setTab(t)} className={`flex-1 py-3 text-sm font-semibold uppercase tracking-wider ${tab === t ? 'border-b-2 border-accent text-ink' : 'text-muted'}`} data-testid={`editor-tab-${t}`}>{t === 'seo' ? 'SEO' : 'Publish'}</button>)}
            </div>
            <div className="p-5">
              {tab === 'publish'
                ? <PublishPanel post={post} set={set} flatCats={flatCats} user={user} onPickFeatured={() => setModal('featured')} />
                : <SeoPanel post={post} html={html} setSeo={setSeo} url={url} />}
            </div>
          </aside>
        )}
      </div>
      <MediaPicker open={modal === 'featured'} onClose={() => setModal(null)} onSelect={(m) => set({ featuredImage: { url: m.url, alt: m.alt, caption: m.caption, credit: m.credit, width: m.width, height: m.height, publicId: m.publicId } })} />
      <RevisionsModal open={modal === 'revisions'} onClose={() => setModal(null)} postId={post._id} onRestored={() => { toast.success('Revision restored — reloading'); setDirty(false); setTimeout(() => window.location.reload(), 400); }} />
      <PreviewModal open={modal === 'preview'} onClose={() => setModal(null)} post={post} html={html} />
    </div>
  );
}
