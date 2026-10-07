'use client';

import { useState } from 'react';
import { Monitor, Smartphone } from 'lucide-react';
import { SITE_URL } from '@/constants';

export function SerpPreview({ title, description, path }) {
  const [mode, setMode] = useState('desktop');
  const host = SITE_URL.replace(/^https?:\/\//, '');
  const crumbs = [host, ...path.split('/').filter(Boolean)].join(' › ');
  const max = mode === 'desktop' ? 60 : 55;
  return (
    <div data-testid="serp-preview">
      <div className="mb-2 flex items-center justify-between">
        <p className="label !mb-0">Google preview</p>
        <div className="flex gap-1">
          <button type="button" onClick={() => setMode('desktop')} className={`rounded p-1 ${mode === 'desktop' ? 'bg-ink text-paper' : 'text-muted'}`} aria-label="Desktop preview" data-testid="serp-desktop"><Monitor size={14} /></button>
          <button type="button" onClick={() => setMode('mobile')} className={`rounded p-1 ${mode === 'mobile' ? 'bg-ink text-paper' : 'text-muted'}`} aria-label="Mobile preview" data-testid="serp-mobile"><Smartphone size={14} /></button>
        </div>
      </div>
      <div className={`rounded-lg border border-hairline bg-white p-4 font-[arial,sans-serif] ${mode === 'mobile' ? 'max-w-[360px]' : ''}`}>
        <p className="truncate text-xs text-[#202124]">{crumbs}</p>
        <p className="mt-1 text-[18px] leading-snug text-[#1a0dab]">{title.length > max ? `${title.slice(0, max)}…` : title || 'Add an SEO title'}</p>
        <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-[#4d5156]">{description || 'Add a meta description to control how this page appears in search results.'}</p>
      </div>
    </div>
  );
}

export function SocialPreview({ title, description, image }) {
  const host = SITE_URL.replace(/^https?:\/\//, '').toUpperCase();
  return (
    <div data-testid="og-preview">
      <p className="label">Open Graph / Twitter card</p>
      <div className="overflow-hidden rounded-lg border border-hairline bg-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {image ? <img src={image} alt="" className="aspect-[1.91/1] w-full object-cover" /> : <div className="aspect-[1.91/1] bg-subtle" />}
        <div className="border-t border-hairline p-3">
          <p className="text-[11px] text-muted">{host}</p>
          <p className="line-clamp-1 font-semibold">{title}</p>
          <p className="line-clamp-2 text-xs text-muted">{description}</p>
        </div>
      </div>
    </div>
  );
}
