'use client';

import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function Modal({ open, onClose, title, children, footer, wide = false, testId = 'modal' }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-sm sm:p-10" onMouseDown={(e) => e.target === e.currentTarget && onClose()} role="dialog" aria-modal="true" aria-label={title}>
      <div className={`w-full animate-fadeUp rounded-lg border border-hairline bg-card shadow-2xl ${wide ? 'max-w-5xl' : 'max-w-lg'}`} data-testid={testId}>
        <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
          <h2 className="font-serif text-lg font-bold">{title}</h2>
          <button type="button" onClick={onClose} className="rounded p-1 hover:bg-subtle" aria-label="Close" data-testid={`${testId}-close`}><X size={18} /></button>
        </div>
        <div className="max-h-[75vh] overflow-y-auto p-5">{children}</div>
        {footer && <div className="flex justify-end gap-2 border-t border-hairline px-5 py-3">{footer}</div>}
      </div>
    </div>
  );
}
