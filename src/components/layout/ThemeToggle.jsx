'use client';

import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle({ className = '' }) {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* private mode */ }
  };
  return (
    <button type="button" onClick={toggle} className={`rounded-full p-2 text-ink2 transition-colors hover:bg-subtle hover:text-accent ${className}`} aria-label="Toggle dark mode" data-testid="theme-toggle">
      <Sun size={18} className="hidden dark:block" />
      <Moon size={18} className="dark:hidden" />
    </button>
  );
}
