'use client';

import { useEffect, useState } from 'react';
import Modal from '@/components/common/Modal';
import { postService } from '@/services/postService';
import { formatDateTime } from '@/utils/format';

export function RevisionsModal({ open, onClose, postId, onRestored }) {
  const [revs, setRevs] = useState([]);
  const [active, setActive] = useState(null);
  useEffect(() => { if (open && postId) postService.revisions(postId).then((r) => { setRevs(r); setActive(r[0] || null); }).catch(() => {}); }, [open, postId]);
  const restore = async () => { const p = await postService.restore(postId, active._id); onRestored(p); onClose(); };
  return (
    <Modal open={open} onClose={onClose} title="Revision history" wide testId="revisions-modal"
      footer={active && <button type="button" className="btn-primary" onClick={restore} data-testid="revision-restore">Restore this version</button>}>
      <div className="grid gap-4 md:grid-cols-[240px_1fr]">
        <ul className="max-h-[60vh] space-y-1 overflow-y-auto">
          {revs.map((r) => (
            <li key={r._id}><button type="button" onClick={() => setActive(r)} className={`w-full rounded-md px-3 py-2 text-left text-sm ${active?._id === r._id ? 'bg-ink text-paper' : 'hover:bg-subtle'}`} data-testid={`revision-${r._id}`}>
              <span className="block font-semibold">{formatDateTime(r.createdAt)}</span><span className="text-xs opacity-75">{r.editorName} · {r.note} · {r.wordCount} words</span>
            </button></li>
          ))}
          {!revs.length && <li className="text-sm text-muted">No revisions yet. Save the post to create one.</li>}
        </ul>
        {active && <div className="max-h-[60vh] overflow-y-auto rounded-md border border-hairline p-5"><h3 className="font-serif text-2xl font-bold">{active.title}</h3><div className="article-body mt-4 !text-base" dangerouslySetInnerHTML={{ __html: active.content }} /></div>}
      </div>
    </Modal>
  );
}

export function PreviewModal({ open, onClose, post, html }) {
  const [mode, setMode] = useState('desktop');
  return (
    <Modal open={open} onClose={onClose} title="Preview" wide testId="preview-modal">
      <div className="mb-4 flex justify-center gap-2">
        {['desktop', 'mobile'].map((m) => <button key={m} type="button" onClick={() => setMode(m)} className={`btn ${mode === m ? 'bg-ink text-paper' : 'btn-ghost'} capitalize`} data-testid={`preview-${m}`}>{m}</button>)}
      </div>
      <div className={`mx-auto rounded-lg border border-hairline bg-paper p-6 transition-[max-width] ${mode === 'mobile' ? 'max-w-[390px]' : 'max-w-4xl'}`}>
        <p className="kicker">{post.type}</p>
        <h1 className={`mt-2 font-serif font-extrabold leading-tight ${mode === 'mobile' ? 'text-3xl' : 'text-5xl'}`}>{post.title || 'Untitled'}</h1>
        {post.subtitle && <p className="mt-3 text-lg text-ink2">{post.subtitle}</p>}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {post.featuredImage?.url && <img src={post.featuredImage.url} alt={post.featuredImage.alt} className="mt-6 aspect-video w-full rounded object-cover" />}
        <div className="article-body mt-6" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </Modal>
  );
}
