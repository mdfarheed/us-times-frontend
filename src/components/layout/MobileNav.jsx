'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

function Branch({ nodes, depth = 0, onNavigate }) {
  if (!nodes?.length) return null;

  return (
    <ul className={depth ? 'ml-3 border-l border-hairline pl-4' : ''}>
      {nodes
        .filter((n) => n.showInMenu !== false)
        .map((n) => (
          <li key={n._id} className="py-1">
            <Link
              href={`/${n.path}`}
              onClick={onNavigate}
              className={
                depth
                  ? 'block py-2 text-sm text-ink2 transition-colors hover:text-accent'
                  : 'block py-2.5 font-serif text-lg font-bold transition-colors hover:text-accent'
              }
            >
              {n.name}
            </Link>

            {n.children?.length > 0 && (
              <Branch
                nodes={n.children}
                depth={depth + 1}
                onNavigate={onNavigate}
              />
            )}
          </li>
        ))}
    </ul>
  );
}

export default function MobileNav({ tree = [] }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
  };

  const drawer = open ? (
    <>
      {/* Full-screen backdrop */}
      <div
        className="fixed inset-0 z-[9998] h-[100dvh] w-[100vw] bg-black/50"
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* Full-screen mobile drawer */}
      <aside
        className="fixed left-0 top-0 z-[9999] flex h-[100dvh] w-[100vw] max-w-[100vw] flex-col overflow-hidden bg-card shadow-2xl"
        style={{
          width: '100vw',
          maxWidth: '100vw',
          height: '100dvh',
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        data-testid="mobile-nav-drawer"
      >
        {/* Drawer Header */}
        <div className="flex h-[64px] min-h-[64px] w-full shrink-0 items-center justify-between border-b border-hairline bg-card px-4">
          <Link
            href="/"
            onClick={closeMenu}
            className="font-serif text-2xl font-extrabold tracking-tight"
          >
            The Biz Frontier
          </Link>

          <button
            type="button"
            onClick={closeMenu}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ink2 transition-colors hover:bg-subtle hover:text-accent"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        {/* Menu Content */}
        <div className="min-h-0 w-full flex-1 overflow-x-hidden overflow-y-auto overscroll-contain bg-card px-5 py-6">
          <Branch
            nodes={tree}
            onNavigate={closeMenu}
          />

          <Link
            href="/search"
            onClick={closeMenu}
            className="mt-8 block w-full rounded-md bg-ink px-4 py-3 text-center font-mono text-xs font-bold uppercase tracking-[0.15em] text-white transition-opacity hover:opacity-90"
          >
            Search
          </Link>

          <div className="h-8" />
        </div>
      </aside>
    </>
  ) : null;

  return (
    <>
      {/* Mobile menu button */}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="relative z-[9997] flex h-10 w-10 items-center justify-center rounded-full text-ink2 transition-colors hover:bg-subtle hover:text-accent"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        data-testid="mobile-nav-toggle"
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Render drawer directly under body */}
      {mounted && createPortal(drawer, document.body)}
    </>
  );
}