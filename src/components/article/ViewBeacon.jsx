'use client';

import { useEffect } from 'react';

// Fire-and-forget view counter; runs after hydration so it never blocks rendering.
export default function ViewBeacon({ id }) {
  useEffect(() => {
    const url = `${process.env.NEXT_PUBLIC_API_URL}/api/public/views/${id}`;
    if (navigator.sendBeacon) navigator.sendBeacon(url);
    else fetch(url, { method: 'POST', keepalive: true }).catch(() => {});
  }, [id]);
  return null;
}
