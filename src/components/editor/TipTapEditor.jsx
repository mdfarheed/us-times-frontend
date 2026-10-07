'use client';

import { useRef, useState } from 'react';
import { EditorContent, useEditor } from '@tiptap/react';
import { buildExtensions, cleanPastedHTML } from './extensions';
import Toolbar from './Toolbar';
import BubbleToolbar from './BubbleToolbar';
import SlashMenu from './SlashMenu';
import LinkDialog from './LinkDialog';
import MediaPicker from './MediaPicker';
import Modal from '@/components/common/Modal';
import { mediaService } from '@/services/mediaService';
import { parseEmbed } from '@/utils/embed';
import { toast } from '@/components/common/Toast';

const figureOf = (m) => ({ type: 'figure', attrs: { src: m.url, alt: m.alt || '', caption: m.caption || '', credit: m.credit || '' } });

async function uploadFiles(files, editor, pos) {
  const imgs = [...files].filter((f) => f.type.startsWith('image/'));
  if (!imgs.length) return false;
  toast.info(`Uploading ${imgs.length} image(s)…`);
  for (const f of imgs) {
    try {
      const m = await mediaService.upload(f, { alt: '' });
      editor.chain().focus().insertContentAt(pos ?? editor.state.selection.to, figureOf(m)).run();
    } catch (e) { toast.error(e.message); }
  }
  return true;
}

export default function TipTapEditor({ initialContent, onUpdate, onReady }) {
  const wrapperRef = useRef(null);
  const [linkOpen, setLinkOpen] = useState(false);
  const [picker, setPicker] = useState(null); // 'image' | 'gallery' | 'side'
  const [embedOpen, setEmbedOpen] = useState(false);
  const [embedUrl, setEmbedUrl] = useState('');
  const [buttonOpen, setButtonOpen] = useState(false);
  const [btn, setBtn] = useState({ text: 'Read more', href: '' });

  const editor = useEditor({
    extensions: buildExtensions(),
    content: initialContent,
    immediatelyRender: false,
    editorProps: {
      attributes: { class: 'article-body editor-canvas mx-auto min-h-[60vh] outline-none', 'data-testid': 'editor-content' },
      transformPastedHTML: cleanPastedHTML,
      handlePaste: (view, event) => (event.clipboardData?.files?.length ? (uploadFiles(event.clipboardData.files, editorRef.current), true) : false),
      handleDrop: (view, event, slice, moved) => {
        if (moved || !event.dataTransfer?.files?.length) return false;
        const pos = view.posAtCoords({ left: event.clientX, top: event.clientY })?.pos;
        uploadFiles(event.dataTransfer.files, editorRef.current, pos);
        return true;
      },
      handleKeyDown: (view, event) => {
        if ((event.metaKey || event.ctrlKey) && event.key === 'k') { event.preventDefault(); setLinkOpen(true); return true; }
        return false;
      },
    },
    onCreate: ({ editor: e }) => onReady?.(e),
    onUpdate: ({ editor: e }) => onUpdate?.(e),
  });
  const editorRef = useRef(null);
  editorRef.current = editor;

  const onAction = (action) => {
    if (action === 'embed') { setEmbedUrl(''); setEmbedOpen(true); } else if (action === 'button') setButtonOpen(true); else setPicker(action);
  };

  const onPicked = (sel) => {
    const list = Array.isArray(sel) ? sel : [sel];
    if (picker === 'image') editor.chain().focus().insertContent(figureOf(list[0])).run();
    else editor.chain().focus().insertContent({ type: 'gallery', attrs: { layout: picker === 'side' ? 'grid-2' : list.length > 3 ? 'carousel' : 'grid-3', images: list.map((m) => ({ src: m.url, alt: m.alt || '' })) } }).run();
  };

  const insertEmbed = () => {
    const e = parseEmbed(embedUrl);
    if (!e) { toast.error('That URL is not on the embed allow-list'); return; }
    editor.chain().focus().insertContent({ type: 'embed', attrs: e }).run();
    setEmbedOpen(false);
  };

  return (
    <div ref={wrapperRef} className="relative">
      <Toolbar editor={editor} onAction={onAction} onLink={() => setLinkOpen(true)} />
      <div className="px-4 py-8 sm:px-8"><EditorContent editor={editor} /></div>
      <BubbleToolbar editor={editor} onLink={() => setLinkOpen(true)} />
      <SlashMenu editor={editor} onAction={onAction} wrapperRef={wrapperRef} />
      <LinkDialog editor={editor} open={linkOpen} onClose={() => setLinkOpen(false)} />
      <MediaPicker open={!!picker} multiple={picker === 'gallery' || picker === 'side'} onClose={() => setPicker(null)} onSelect={onPicked} />
      <Modal open={embedOpen} onClose={() => setEmbedOpen(false)} title="Embed content" testId="embed-dialog" footer={<button type="button" className="btn-primary" onClick={insertEmbed} data-testid="embed-insert">Embed</button>}>
        <input className="input" autoFocus placeholder="Paste a YouTube, X, Instagram, Facebook, LinkedIn, Google Maps or Spotify URL" value={embedUrl} onChange={(e) => setEmbedUrl(e.target.value)} data-testid="embed-url-input" />
        <p className="mt-2 text-xs text-muted">Embeds load only when a reader clicks (facade pattern) to keep pages fast.</p>
      </Modal>
      <Modal open={buttonOpen} onClose={() => setButtonOpen(false)} title="Button block" testId="button-dialog" footer={<button type="button" className="btn-primary" onClick={() => { editor.chain().focus().insertContent({ type: 'buttonBlock', attrs: btn }).run(); setButtonOpen(false); }} data-testid="button-insert">Insert</button>}>
        <div className="space-y-3"><input className="input" placeholder="Label" value={btn.text} onChange={(e) => setBtn({ ...btn, text: e.target.value })} data-testid="button-text-input" /><input className="input" placeholder="https://…" value={btn.href} onChange={(e) => setBtn({ ...btn, href: e.target.value })} data-testid="button-href-input" /></div>
      </Modal>
    </div>
  );
}
