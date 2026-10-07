'use client';

import { useState } from 'react';
import { ChevronRight, GripVertical, Plus, Pencil, Trash as Trash2, EyeOff } from 'lucide-react';

// Collapsible drag-and-drop tree. Drop on top/bottom edge = reorder as sibling, middle = nest inside.
function Row({ node, depth, onDrop, dragId, setDragId, onEdit, onAdd, onDelete, collapsed, toggle, cm }) {
  const [zone, setZone] = useState(null);
  const hasKids = node.children?.length > 0;
  const over = (e) => {
    if (!dragId || dragId === node._id) return;
    e.preventDefault();
    const r = e.currentTarget.getBoundingClientRect();
    const y = (e.clientY - r.top) / r.height;
    setZone(y < 0.28 ? 'before' : y > 0.72 ? 'after' : 'inside');
  };
  return (
    <li>
      <div draggable onDragStart={(e) => { setDragId(node._id); e.dataTransfer.effectAllowed = 'move'; }} onDragEnd={() => { setDragId(null); setZone(null); }}
        onDragOver={over} onDragLeave={() => setZone(null)} onDrop={(e) => { e.preventDefault(); onDrop(node, zone); setZone(null); }}
        className={`group flex items-center gap-2 border-b border-hairline px-3 py-2.5 transition-colors ${zone === 'inside' ? 'bg-accent/10' : 'hover:bg-subtle/60'} ${zone === 'before' ? 'shadow-[inset_0_2px_0_rgb(var(--accent))]' : ''} ${zone === 'after' ? 'shadow-[inset_0_-2px_0_rgb(var(--accent))]' : ''}`}
        style={{ paddingLeft: 12 + depth * 28 }} data-testid={`cat-row-${node.slug}`}>
        <GripVertical size={14} className="cursor-grab text-muted" aria-hidden />
        <button type="button" onClick={() => toggle(node._id)} className={`rounded p-0.5 ${hasKids ? '' : 'invisible'}`} aria-label={collapsed ? 'Expand' : 'Collapse'} data-testid={`cat-toggle-${node.slug}`}><ChevronRight size={14} className={`transition-transform ${collapsed ? '' : 'rotate-90'}`} /></button>
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: node.color || 'rgb(var(--hairline))' }} />
        <span className="font-semibold">{node.name}</span>
        <span className="font-mono text-[11px] text-muted">/{node.path}</span>
        {!node.isActive && <span className="rounded bg-subtle px-1.5 text-[10px] font-bold uppercase text-muted">Inactive</span>}
        {!node.showInMenu && <EyeOff size={12} className="text-muted" aria-label="Hidden from menu" />}
        <span className="ml-auto text-xs text-muted">{node.postCount} posts</span>
        <div className="flex gap-0.5 opacity-60 group-hover:opacity-100">
          <button type="button" onClick={() => onAdd(node)} className="rounded p-1 hover:bg-card" aria-label={`Add sub-category to ${node.name}`} data-testid={`cat-add-child-${node.slug}`}><Plus size={14} /></button>
          <button type="button" onClick={() => onEdit(node)} className="rounded p-1 hover:bg-card" aria-label={`Edit ${node.name}`} data-testid={`cat-edit-${node.slug}`}><Pencil size={14} /></button>
          <button type="button" onClick={() => onDelete(node)} className="rounded p-1 text-red-600 hover:bg-card" aria-label={`Delete ${node.name}`} data-testid={`cat-delete-${node.slug}`}><Trash2 size={14} /></button>
        </div>
      </div>
      {hasKids && !collapsed && <Branch nodes={node.children} depth={depth + 1} {...{ onDrop, dragId, setDragId, onEdit, onAdd, onDelete, toggle }} collapsedMap={cm} />}
    </li>
  );
}

function Branch({ nodes, depth = 0, collapsedMap: cm, ...rest }) {
  return (
    <ul>
      {nodes.map((n) => <Row key={n._id} node={n} depth={depth} collapsed={!!cm[n._id]} cm={cm} {...rest} />)}
    </ul>
  );
}

export default function CategoryTree({ tree, onMove, onEdit, onAdd, onDelete }) {
  const [dragId, setDragId] = useState(null);
  const [collapsed, setCollapsed] = useState({});
  const toggle = (id) => setCollapsed((c) => ({ ...c, [id]: !c[id] }));

  const parentOf = (nodes, id, parent = null) => {
    for (const n of nodes) {
      if (n._id === id) return { parent, siblings: nodes };
      const r = parentOf(n.children || [], id, n);
      if (r) return r;
    }
    return null;
  };

  const onDrop = (target, zone) => {
    if (!dragId || !zone || dragId === target._id) return;
    if (zone === 'inside') return onMove(dragId, target._id, target.children?.length || 0);
    const { parent, siblings } = parentOf(tree, target._id);
    const without = siblings.filter((s) => s._id !== dragId);
    const idx = without.findIndex((s) => s._id === target._id) + (zone === 'after' ? 1 : 0);
    return onMove(dragId, parent?._id || null, idx);
  };

  return (
    <div className="card overflow-hidden" data-testid="category-tree">
      <Branch nodes={tree} collapsedMap={collapsed} onDrop={onDrop} dragId={dragId} setDragId={setDragId} onEdit={onEdit} onAdd={onAdd} onDelete={onDelete} toggle={toggle} />
      <div onDragOver={(e) => dragId && e.preventDefault()} onDrop={() => dragId && onMove(dragId, null, tree.length)} className="px-4 py-3 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-muted" data-testid="cat-root-dropzone">Drop here to make top-level</div>
    </div>
  );
}
