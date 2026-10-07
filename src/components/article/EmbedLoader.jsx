'use client';

import { useEffect } from 'react';

const LABELS = { youtube: 'Play video', vimeo: 'Play video', twitter: 'Load post from X', instagram: 'Load Instagram post', facebook: 'Load Facebook post', linkedin: 'Load LinkedIn post', maps: 'Load map', spotify: 'Load audio', iframe: 'Load embedded content' };

// Facade pattern: third-party iframes load only after the reader clicks.
export default function EmbedLoader() {
  useEffect(() => {
    document.querySelectorAll('[data-type="embed"]:not([data-ready])').forEach((el) => {
      el.setAttribute('data-ready', '1');
      const provider = el.getAttribute('data-provider');
      const src = el.getAttribute('data-src');
      const tall = ['twitter', 'instagram', 'facebook', 'linkedin'].includes(provider);
      el.style.aspectRatio = tall ? '4 / 5' : provider === 'spotify' ? '16 / 5' : '16 / 9';
      el.style.maxWidth = tall ? '540px' : '';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'absolute inset-0 flex flex-col items-center justify-center gap-3 text-ink2 hover:text-accent transition-colors';
      btn.innerHTML = `<span style="width:64px;height:64px;border-radius:9999px;background:rgb(var(--accent));display:flex;align-items:center;justify-content:center"><svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg></span><span class="font-mono text-[11px] uppercase tracking-[0.2em]">${LABELS[provider] || LABELS.iframe}</span>`;
      btn.setAttribute('aria-label', LABELS[provider] || LABELS.iframe);
      btn.onclick = () => {
        const iframe = document.createElement('iframe');
        iframe.src = src;
        iframe.title = `${provider} embed`;
        iframe.className = 'absolute inset-0 h-full w-full';
        iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        iframe.setAttribute('allowfullscreen', '');
        el.replaceChildren(iframe);
      };
      el.replaceChildren(btn);
    });
  }, []);
  return null;
}
