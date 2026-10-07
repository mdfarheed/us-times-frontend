'use client';

import { Bold, Italic, Underline, Strikethrough, Highlighter, Code, Link2, TextAlignStart as AlignLeft, TextAlignCenter as AlignCenter, TextAlignEnd as AlignRight, TextAlignJustify as AlignJustify, Undo2, Redo2, Plus, Rows3, Columns3, Trash as Trash2, Palette } from 'lucide-react';
import { BLOCKS } from './blocks';

const COLORS = ['#111827', '#C8102E', '#0F52BA', '#10B981', '#8B5CF6', '#EA580C'];

export function Btn({ onClick, active, label, children, testId, disabled }) {
  return (
    <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={onClick} disabled={disabled} title={label} aria-label={label} aria-pressed={!!active}
      className={`flex h-8 min-w-8 items-center justify-center rounded px-1.5 text-sm transition-colors disabled:opacity-30 ${active ? 'bg-ink text-paper' : 'text-ink2 hover:bg-subtle'}`} data-testid={testId}>
      {children}
    </button>
  );
}

const Sep = () => <span className="mx-1 h-5 w-px bg-hairline" />;

export default function Toolbar({ editor, onAction, onLink }) {
  if (!editor) return null;
  const c = () => editor.chain().focus();
  const inTable = editor.isActive('table');
  return (
    <div className="sticky top-[49px] z-30 flex flex-wrap items-center gap-0.5 border-b border-hairline bg-card/95 px-3 py-1.5 backdrop-blur" data-testid="editor-toolbar">
      <Btn label="Undo (Ctrl+Z)" onClick={() => c().undo().run()} disabled={!editor.can().undo()} testId="tb-undo"><Undo2 size={15} /></Btn>
      <Btn label="Redo (Ctrl+Shift+Z)" onClick={() => c().redo().run()} disabled={!editor.can().redo()} testId="tb-redo"><Redo2 size={15} /></Btn>
      <Sep />
      <select className="h-8 rounded border border-hairline bg-card px-2 text-sm" data-testid="tb-block-type"
        value={editor.isActive('heading', { level: 2 }) ? 'h2' : editor.isActive('heading', { level: 3 }) ? 'h3' : editor.isActive('heading', { level: 4 }) ? 'h4' : 'p'}
        onChange={(e) => (e.target.value === 'p' ? c().setParagraph().run() : c().toggleHeading({ level: Number(e.target.value[1]) }).run())}>
        <option value="p">Paragraph</option><option value="h2">Heading 2</option><option value="h3">Heading 3</option><option value="h4">Heading 4</option>
      </select>
      <Sep />
      <Btn label="Bold (Ctrl+B)" active={editor.isActive('bold')} onClick={() => c().toggleBold().run()} testId="tb-bold"><Bold size={15} /></Btn>
      <Btn label="Italic (Ctrl+I)" active={editor.isActive('italic')} onClick={() => c().toggleItalic().run()} testId="tb-italic"><Italic size={15} /></Btn>
      <Btn label="Underline (Ctrl+U)" active={editor.isActive('underline')} onClick={() => c().toggleUnderline().run()} testId="tb-underline"><Underline size={15} /></Btn>
      <Btn label="Strikethrough" active={editor.isActive('strike')} onClick={() => c().toggleStrike().run()} testId="tb-strike"><Strikethrough size={15} /></Btn>
      <Btn label="Highlight" active={editor.isActive('highlight')} onClick={() => c().toggleHighlight().run()} testId="tb-highlight"><Highlighter size={15} /></Btn>
      <Btn label="Inline code" active={editor.isActive('code')} onClick={() => c().toggleCode().run()} testId="tb-code"><Code size={15} /></Btn>
      <Btn label="Link (Ctrl+K)" active={editor.isActive('link')} onClick={onLink} testId="tb-link"><Link2 size={15} /></Btn>
      <div className="group relative">
        <Btn label="Text colour" testId="tb-color"><Palette size={15} /></Btn>
        <div className="invisible absolute left-0 top-full z-40 flex gap-1 rounded border border-hairline bg-card p-1.5 shadow-lg group-hover:visible">
          {COLORS.map((col) => <button key={col} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => c().setColor(col).run()} className="h-5 w-5 rounded-full border border-hairline" style={{ background: col }} aria-label={`Colour ${col}`} />)}
          <button type="button" onClick={() => c().unsetColor().run()} className="px-1 text-xs">Reset</button>
        </div>
      </div>
      <Sep />
      <Btn label="Align left" active={editor.isActive({ textAlign: 'left' })} onClick={() => c().setTextAlign('left').run()} testId="tb-align-left"><AlignLeft size={15} /></Btn>
      <Btn label="Align center" active={editor.isActive({ textAlign: 'center' })} onClick={() => c().setTextAlign('center').run()} testId="tb-align-center"><AlignCenter size={15} /></Btn>
      <Btn label="Align right" active={editor.isActive({ textAlign: 'right' })} onClick={() => c().setTextAlign('right').run()} testId="tb-align-right"><AlignRight size={15} /></Btn>
      <Btn label="Justify" active={editor.isActive({ textAlign: 'justify' })} onClick={() => c().setTextAlign('justify').run()} testId="tb-align-justify"><AlignJustify size={15} /></Btn>
      <Sep />
      <div className="group relative">
        <Btn label="Insert block" testId="tb-insert"><Plus size={15} /> <span className="ml-1 text-xs font-semibold">Insert</span></Btn>
        <div className="invisible absolute left-0 top-full z-40 grid w-[420px] grid-cols-2 gap-0.5 rounded-lg border border-hairline bg-card p-1.5 shadow-xl group-hover:visible" data-testid="tb-insert-menu">
          {BLOCKS.filter((b) => !['p', 'h2', 'h3', 'h4'].includes(b.key)).map((b) => (
            <button key={b.key} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => (b.run ? b.run(editor) : onAction(b.action))} className="flex items-center gap-2 rounded px-2 py-1.5 text-left text-sm hover:bg-subtle" data-testid={`insert-${b.key}`}>
              <b.Icon size={14} /> {b.label}
            </button>
          ))}
        </div>
      </div>
      {inTable && (
        <>
          <Sep />
          <Btn label="Add row" onClick={() => c().addRowAfter().run()} testId="tb-row-add"><Rows3 size={15} />+</Btn>
          <Btn label="Delete row" onClick={() => c().deleteRow().run()} testId="tb-row-del"><Rows3 size={15} />−</Btn>
          <Btn label="Add column" onClick={() => c().addColumnAfter().run()} testId="tb-col-add"><Columns3 size={15} />+</Btn>
          <Btn label="Delete column" onClick={() => c().deleteColumn().run()} testId="tb-col-del"><Columns3 size={15} />−</Btn>
          <Btn label="Delete table" onClick={() => c().deleteTable().run()} testId="tb-table-del"><Trash2 size={15} /></Btn>
        </>
      )}
    </div>
  );
}
