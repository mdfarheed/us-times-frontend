'use client';

import { BubbleMenu } from '@tiptap/react';
import { Bold, Italic, Underline, Link2, Heading2, Heading3, Quote, Highlighter, TextAlignStart as AlignLeft, TextAlignCenter as AlignCenter, TextAlignEnd as AlignRight, Trash as Trash2, TriangleAlert as AlertTriangle } from 'lucide-react';
import { Btn } from './Toolbar';

function ImageControls({ editor }) {
  const attrs = editor.getAttributes('figure');
  const set = (a) => editor.chain().updateAttributes('figure', a).run();
  return (
    <div className="w-[340px] space-y-2 p-2" data-testid="image-controls">
      <div className="flex items-center gap-1">
        {[25, 50, 75, 100].map((w) => <Btn key={w} label={`Width ${w}%`} active={Number(attrs.width) === w} onClick={() => set({ width: w })} testId={`img-width-${w}`}><span className="text-xs">{w}%</span></Btn>)}
        <span className="mx-1 h-5 w-px bg-hairline" />
        <Btn label="Align left" active={attrs.align === 'left'} onClick={() => set({ align: 'left' })} testId="img-align-left"><AlignLeft size={14} /></Btn>
        <Btn label="Align center" active={attrs.align === 'center'} onClick={() => set({ align: 'center' })} testId="img-align-center"><AlignCenter size={14} /></Btn>
        <Btn label="Align right" active={attrs.align === 'right'} onClick={() => set({ align: 'right' })} testId="img-align-right"><AlignRight size={14} /></Btn>
        <Btn label="Remove image" onClick={() => editor.chain().focus().deleteSelection().run()} testId="img-delete"><Trash2 size={14} /></Btn>
      </div>
      <input className="input !py-1 text-xs" placeholder="Alt text (required for SEO & accessibility)" value={attrs.alt || ''} onChange={(e) => set({ alt: e.target.value })} data-testid="img-alt-input" />
      {!attrs.alt && <p className="flex items-center gap-1 text-[11px] text-amber-600" data-testid="img-alt-warning"><AlertTriangle size={12} /> Alt text is missing</p>}
      <input className="input !py-1 text-xs" placeholder="Caption" value={attrs.caption || ''} onChange={(e) => set({ caption: e.target.value })} data-testid="img-caption-input" />
      <input className="input !py-1 text-xs" placeholder="Credit (e.g. Reuters)" value={attrs.credit || ''} onChange={(e) => set({ credit: e.target.value })} data-testid="img-credit-input" />
    </div>
  );
}

export default function BubbleToolbar({ editor, onLink }) {
  if (!editor) return null;
  const c = () => editor.chain().focus();
  return (
    <>
      <BubbleMenu editor={editor} pluginKey="textBubble" tippyOptions={{ duration: 120, maxWidth: 'none' }}
        shouldShow={({ editor: e, state }) => !state.selection.empty && !e.isActive('figure') && !e.isActive('codeBlock')}>
        <div className="flex items-center gap-0.5 rounded-lg border border-hairline bg-card p-1 shadow-xl" data-testid="bubble-menu">
          <Btn label="Bold" active={editor.isActive('bold')} onClick={() => c().toggleBold().run()} testId="bubble-bold"><Bold size={14} /></Btn>
          <Btn label="Italic" active={editor.isActive('italic')} onClick={() => c().toggleItalic().run()} testId="bubble-italic"><Italic size={14} /></Btn>
          <Btn label="Underline" active={editor.isActive('underline')} onClick={() => c().toggleUnderline().run()}><Underline size={14} /></Btn>
          <Btn label="Highlight" active={editor.isActive('highlight')} onClick={() => c().toggleHighlight().run()}><Highlighter size={14} /></Btn>
          <Btn label="Link" active={editor.isActive('link')} onClick={onLink} testId="bubble-link"><Link2 size={14} /></Btn>
          <Btn label="Heading 2" active={editor.isActive('heading', { level: 2 })} onClick={() => c().toggleHeading({ level: 2 }).run()} testId="bubble-h2"><Heading2 size={14} /></Btn>
          <Btn label="Heading 3" active={editor.isActive('heading', { level: 3 })} onClick={() => c().toggleHeading({ level: 3 }).run()}><Heading3 size={14} /></Btn>
          <Btn label="Quote" active={editor.isActive('blockquote')} onClick={() => c().toggleBlockquote().run()}><Quote size={14} /></Btn>
        </div>
      </BubbleMenu>
      <BubbleMenu editor={editor} pluginKey="imageBubble" tippyOptions={{ duration: 120, maxWidth: 'none', placement: 'bottom' }} shouldShow={({ editor: e }) => e.isActive('figure')}>
        <div className="rounded-lg border border-hairline bg-card shadow-xl"><ImageControls editor={editor} /></div>
      </BubbleMenu>
    </>
  );
}
