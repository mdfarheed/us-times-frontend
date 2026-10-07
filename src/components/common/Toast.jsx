'use client';

import { useEffect, useState } from 'react';

let push = () => {};

export const toast = {
  success: (m) => push({ type: 'success', m }),
  error: (m) => push({ type: 'error', m }),
  info: (m) => push({ type: 'info', m }),
};

const TONE = { success: 'border-l-emerald-500', error: 'border-l-red-500', info: 'border-l-blue-500' };

export function Toaster() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    push = (t) => {
      const id = Math.random();
      setItems((s) => [...s, { ...t, id }]);
      setTimeout(() => setItems((s) => s.filter((x) => x.id !== id)), 4000);
    };
  }, []);
  return (
    <div className="fixed bottom-4 right-4 z-[200] flex w-80 flex-col gap-2" aria-live="polite">
      {items.map((t) => (
        <div key={t.id} className={`animate-fadeUp rounded-md border border-hairline border-l-4 bg-card px-4 py-3 text-sm shadow-lg ${TONE[t.type]}`} data-testid={`toast-${t.type}`}>{t.m}</div>
      ))}
    </div>
  );
}
