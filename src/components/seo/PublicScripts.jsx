'use client';

import { useEffect } from 'react';

// Injects admin-defined header/footer scripts after the page is idle (never render-blocking).
export default function PublicScripts({ html }) {
  useEffect(() => {
    const run = () => {
      const tpl = document.createElement('template');
      tpl.innerHTML = html;
      tpl.content.childNodes.forEach((n) => {
        if (n.nodeName === 'SCRIPT') {
          const s = document.createElement('script');
          [...n.attributes].forEach((a) => s.setAttribute(a.name, a.value));
          s.text = n.textContent;
          document.body.appendChild(s);
        } else document.body.appendChild(n.cloneNode(true));
      });
    };
    const id = 'requestIdleCallback' in window ? window.requestIdleCallback(run) : setTimeout(run, 2000);
    return () => ('cancelIdleCallback' in window ? window.cancelIdleCallback(id) : clearTimeout(id));
  }, [html]);
  return null;
}
