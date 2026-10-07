'use client';

import { useEffect, useRef } from 'react';
import { AUTOSAVE_MS } from '@/constants';

// Runs `save` every AUTOSAVE_MS while dirty, and warns before leaving with unsaved changes.
export default function useAutosave(dirty, save) {
  const saveRef = useRef(save);
  saveRef.current = save;
  useEffect(() => {
    const t = setInterval(() => { if (dirty) saveRef.current(); }, AUTOSAVE_MS);
    return () => clearInterval(t);
  }, [dirty]);
  useEffect(() => {
    const warn = (e) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);
}
