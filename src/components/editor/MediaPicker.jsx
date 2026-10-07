'use client';

import { useCallback, useEffect, useState } from 'react';
import { Upload, Check } from 'lucide-react';
import Modal from '@/components/common/Modal';
import { mediaService } from '@/services/mediaService';
import { toast } from '@/components/common/Toast';

// Cloudinary-backed media library picker. `multiple` returns an array.
export default function MediaPicker({ open, onClose, onSelect, multiple = false }) {
  const [items, setItems] = useState([]);
  const [configured, setConfigured] = useState(true);
  const [selected, setSelected] = useState([]);
  const [busy, setBusy] = useState(false);
  const [url, setUrl] = useState('');

  const load = useCallback(() => mediaService.list({ limit: 60 }).then((r) => { setItems(r.data); setConfigured(r.meta.cloudinaryConfigured); }).catch(() => {}), []);
  useEffect(() => { if (open) { load(); setSelected([]); setUrl(''); } }, [open, load]);

  const upload = async (files) => {
    setBusy(true);
    try {
      for (const f of files) await mediaService.upload(f, { alt: f.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ') });
      toast.success('Uploaded to Cloudinary');
      load();
    } catch (e) { toast.error(e.message); } finally { setBusy(false); }
  };

  const pick = (m) => {
    const img = { url: m.url, alt: m.alt, caption: m.caption, credit: m.credit, width: m.width, height: m.height, publicId: m.publicId };
    if (!multiple) { onSelect(img); onClose(); return; }
    setSelected((s) => (s.find((x) => x.url === img.url) ? s.filter((x) => x.url !== img.url) : [...s, img]));
  };

  return (
    <Modal open={open} onClose={onClose} title="Media library" wide testId="media-picker"
      footer={multiple && <button type="button" className="btn-primary" disabled={!selected.length} onClick={() => { onSelect(selected); onClose(); }} data-testid="media-picker-insert">Insert {selected.length} images</button>}>
      {!configured && <p className="mb-4 rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:bg-amber-950/40 dark:text-amber-300" data-testid="cloudinary-warning">Cloudinary is not configured yet — uploads are disabled. Add your Cloudinary keys to backend .env. You can still insert an image by URL.</p>}
      <div className="mb-4 flex flex-wrap gap-2">
        <label className={`btn-dark cursor-pointer ${busy || !configured ? 'pointer-events-none opacity-50' : ''}`} data-testid="media-upload-label">
          <Upload size={14} /> {busy ? 'Uploading…' : 'Upload images'}
          <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => upload([...e.target.files])} data-testid="media-upload-input" />
        </label>
        <div className="flex flex-1 gap-2">
          <input className="input" placeholder="…or paste an image URL (Cloudinary/Unsplash)" value={url} onChange={(e) => setUrl(e.target.value)} data-testid="media-url-input" />
          <button type="button" className="btn-ghost" disabled={!url} onClick={() => pick({ url, alt: '' })} data-testid="media-url-use">Use URL</button>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
        {items.map((m) => {
          const on = selected.find((x) => x.url === m.url);
          return (
            <button key={m._id} type="button" onClick={() => pick(m)} className={`group relative aspect-square overflow-hidden rounded border-2 ${on ? 'border-accent' : 'border-transparent'}`} data-testid={`media-item-${m._id}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.url.replace('/upload/', '/upload/c_fill,w_240,h_240,f_auto,q_auto/')} alt={m.alt} className="h-full w-full object-cover" loading="lazy" />
              {on && <span className="absolute right-1 top-1 rounded-full bg-accent p-1 text-white"><Check size={12} /></span>}
            </button>
          );
        })}
        {!items.length && <p className="col-span-full py-10 text-center text-sm text-muted">No media yet.</p>}
      </div>
    </Modal>
  );
}
