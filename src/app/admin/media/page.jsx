'use client';

import { useCallback, useEffect, useState } from 'react';
import { Upload, Copy, Trash as Trash2 } from 'lucide-react';
import { PageHeader } from '@/components/admin/ui';
import { mediaService } from '@/services/mediaService';
import { toast } from '@/components/common/Toast';

export default function MediaPage() {
  const [items, setItems] = useState([]);
  const [configured, setConfigured] = useState(true);
  const [busy, setBusy] = useState(false);
  const [search, setSearch] = useState('');
  const load = useCallback(() => mediaService.list({ search, limit: 100 }).then((r) => { setItems(r.data); setConfigured(r.meta.cloudinaryConfigured); }).catch((e) => toast.error(e.message)), [search]);
  useEffect(() => { load(); }, [load]);

  const upload = async (files) => {
    setBusy(true);
    try { for (const f of files) await mediaService.upload(f); toast.success('Uploaded to Cloudinary'); load(); } catch (e) { toast.error(e.message); } finally { setBusy(false); }
  };
  const update = (m, patch) => setItems((s) => s.map((x) => (x._id === m._id ? { ...x, ...patch } : x)));
  const persist = (m) => mediaService.update(m._id, { alt: m.alt, caption: m.caption, credit: m.credit }).then(() => toast.success('Saved')).catch((e) => toast.error(e.message));
  const remove = async (m) => { if (window.confirm('Delete this image from Cloudinary?')) { await mediaService.remove(m._id).catch((e) => toast.error(e.message)); load(); } };

  return (
    <div data-testid="admin-media-page">
      <PageHeader title="Media library" subtitle="All images are stored on Cloudinary and served with f_auto,q_auto."
        actions={<label className={`btn-primary cursor-pointer ${busy || !configured ? 'pointer-events-none opacity-50' : ''}`} data-testid="media-page-upload"><Upload size={14} /> {busy ? 'Uploading…' : 'Upload'}<input type="file" accept="image/*" multiple className="hidden" onChange={(e) => upload([...e.target.files])} /></label>} />
      {!configured && <p className="mb-6 rounded-md bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:bg-amber-950/40 dark:text-amber-300" data-testid="media-cloudinary-warning">Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET in backend/.env to enable uploads.</p>}
      <input className="input mb-6 max-w-sm" placeholder="Search alt text or caption…" value={search} onChange={(e) => setSearch(e.target.value)} data-testid="media-search" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((m) => (
          <div key={m._id} className="card overflow-hidden" data-testid={`media-card-${m._id}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={m.url.replace('/upload/', '/upload/c_fill,w_480,h_300,f_auto,q_auto/')} alt={m.alt} className="aspect-[16/10] w-full object-cover" loading="lazy" />
            <div className="space-y-2 p-3">
              <p className="font-mono text-[10px] text-muted">{m.width}×{m.height} · {Math.round((m.size || 0) / 1024)} KB</p>
              <input className="input !py-1 text-xs" placeholder="Alt text" value={m.alt} onChange={(e) => update(m, { alt: e.target.value })} onBlur={() => persist(m)} />
              <input className="input !py-1 text-xs" placeholder="Caption" value={m.caption} onChange={(e) => update(m, { caption: e.target.value })} onBlur={() => persist(m)} />
              <input className="input !py-1 text-xs" placeholder="Credit" value={m.credit} onChange={(e) => update(m, { credit: e.target.value })} onBlur={() => persist(m)} />
              <div className="flex gap-2"><button type="button" className="btn-ghost flex-1 !py-1 text-xs" onClick={() => { navigator.clipboard.writeText(m.url); toast.success('URL copied'); }}><Copy size={12} /> Copy URL</button><button type="button" className="btn-ghost !py-1 text-xs !text-red-600" onClick={() => remove(m)} aria-label="Delete"><Trash2 size={12} /></button></div>
            </div>
          </div>
        ))}
      </div>
      {!items.length && <p className="py-16 text-center text-muted" data-testid="media-empty">No media uploaded yet.</p>}
    </div>
  );
}
