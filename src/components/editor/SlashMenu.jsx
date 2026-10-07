'use client';

import { useEffect, useState } from 'react';
import { BLOCKS } from './blocks';

// Lightweight "/" command menu driven by editor state; keyboard handled in capture phase.
export default function SlashMenu({ editor, onAction, wrapperRef }) {
  const [state, setState] = useState(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!editor) return undefined;
    const update = () => {
      const { $from, empty } = editor.state.selection;
      if (!empty || $from.parent.type.name !== 'paragraph') return setState(null);
      const before = $from.parent.textBetween(0, $from.parentOffset, '\n', '\0');
      const m = before.match(/(?:^|\s)\/([\w-]*)$/);
      if (!m) return setState(null);
      const coords = editor.view.coordsAtPos($from.pos);
      const box = wrapperRef.current.getBoundingClientRect();
      setState({ query: m[1].toLowerCase(), from: $from.pos - m[1].length - 1, to: $from.pos, top: coords.bottom - box.top + 6, left: coords.left - box.left });
      setIndex(0);
    };
    editor.on('transaction', update);
    return () => editor.off('transaction', update);
  }, [editor, wrapperRef]);

  const items = state ? BLOCKS.filter((b) => b.label.toLowerCase().includes(state.query) || b.key.includes(state.query)) : [];

  const choose = (b) => {
    editor.chain().focus().deleteRange({ from: state.from, to: state.to }).run();
    setState(null);
    if (b.run) b.run(editor); else onAction(b.action);
  };

  useEffect(() => {
    if (!editor || !state) return undefined;
    const onKey = (e) => {
      if (!items.length) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); e.stopPropagation(); setIndex((i) => (i + 1) % items.length); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); e.stopPropagation(); setIndex((i) => (i - 1 + items.length) % items.length); }
      else if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); choose(items[index]); }
      else if (e.key === 'Escape') { e.preventDefault(); setState(null); }
    };
    const dom = editor.view.dom;
    dom.addEventListener('keydown', onKey, true);
    return () => dom.removeEventListener('keydown', onKey, true);
  });

  if (!state || !items.length) return null;
  return (
    <div className="absolute z-50 max-h-80 w-72 overflow-y-auto rounded-lg border border-hairline bg-card p-1 shadow-2xl" style={{ top: state.top, left: Math.max(0, state.left) }} data-testid="slash-menu">
      {items.map((b, i) => (
        <button key={b.key} type="button" onMouseDown={(e) => { e.preventDefault(); choose(b); }} onMouseEnter={() => setIndex(i)}
          className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm ${i === index ? 'bg-subtle' : ''}`} data-testid={`slash-item-${b.key}`}>
          <span className="flex h-8 w-8 items-center justify-center rounded border border-hairline bg-paper"><b.Icon size={15} /></span>
          <span><span className="block font-semibold">{b.label}</span>{b.hint && <span className="text-xs text-muted">{b.hint}</span>}</span>
        </button>
      ))}
    </div>
  );
}
