'use client';

import { useEffect, useState } from 'react';
import Modal from '@/components/common/Modal';
import { Toggle } from '@/components/admin/ui';
import { postService } from '@/services/postService';

// Link editor with rel toggles and internal-post search.
export default function LinkDialog({ editor, open, onClose }) {
  const [href, setHref] = useState('');
  const [newTab, setNewTab] = useState(false);
  const [nofollow, setNofollow] = useState(false);
  const [sponsored, setSponsored] = useState(false);
  const [q, setQ] = useState('');
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!open || !editor) return;
    const a = editor.getAttributes('link');
    setHref(a.href || ''); setNewTab(a.target === '_blank');
    setNofollow(/nofollow/.test(a.rel || '')); setSponsored(/sponsored/.test(a.rel || ''));
    setQ(''); setResults([]);
  }, [open, editor]);

  useEffect(() => {
    if (!open) return undefined;
    const t = setTimeout(() => postService.linkSearch(q).then(setResults).catch(() => {}), 250);
    return () => clearTimeout(t);
  }, [q, open]);

  const apply = () => {
    if (!href) { editor.chain().focus().extendMarkRange('link').unsetLink().run(); onClose(); return; }
    const rel = [nofollow && 'nofollow', sponsored && 'sponsored', newTab && 'noopener noreferrer'].filter(Boolean).join(' ') || null;
    editor.chain().focus().extendMarkRange('link').setLink({ href, target: newTab ? '_blank' : null, rel }).run();
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="Insert link" testId="link-dialog"
      footer={<><button type="button" className="btn-ghost" onClick={() => { setHref(''); editor.chain().focus().unsetLink().run(); onClose(); }} data-testid="link-remove">Remove</button><button type="button" className="btn-primary" onClick={apply} data-testid="link-apply">Apply</button></>}>
      <div className="space-y-4">
        <input className="input" placeholder="https://… or /section/story" value={href} onChange={(e) => setHref(e.target.value)} autoFocus data-testid="link-url-input" />
        <div className="rounded-md border border-hairline px-3 py-1">
          <Toggle label="Open in new tab" checked={newTab} onChange={setNewTab} testId="link-newtab" />
          <Toggle label="rel=nofollow" checked={nofollow} onChange={setNofollow} testId="link-nofollow" />
          <Toggle label="rel=sponsored" checked={sponsored} onChange={setSponsored} testId="link-sponsored" />
        </div>
        <div>
          <p className="label">Link to one of your stories</p>
          <input className="input" placeholder="Search published posts…" value={q} onChange={(e) => setQ(e.target.value)} data-testid="link-internal-search" />
          <ul className="mt-2 max-h-48 divide-y divide-hairline overflow-y-auto rounded-md border border-hairline">
            {results.map((r) => (
              <li key={r._id}><button type="button" className="w-full px-3 py-2 text-left text-sm hover:bg-subtle" onClick={() => setHref(r.url)} data-testid={`link-result-${r._id}`}><span className="font-semibold">{r.title}</span><span className="block text-xs text-muted">{r.url}</span></button></li>
            ))}
          </ul>
        </div>
      </div>
    </Modal>
  );
}
