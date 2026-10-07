'use client';

import { useEffect, useState } from 'react';
import { PageHeader, Field } from '@/components/admin/ui';
import { toast } from '@/components/common/Toast';

// Generic loader/saver form for the singleton SiteSetting document.
export default function SettingsForm({ title, subtitle, load, save, children, testId }) {
  const [s, setS] = useState(null);
  useEffect(() => { load().then(setS).catch((e) => toast.error(e.message)); }, [load]);
  if (!s) return <p className="text-muted">Loading…</p>;
  const set = (patch) => setS({ ...s, ...patch });
  const submit = async (e) => {
    e.preventDefault();
    const { _id, key, createdAt, updatedAt, __v, ...body } = s;
    body.pages = (body.pages || []).map(({ createdAt: c, updatedAt: u, ...p }) => p);
    try { setS(await save(body)); toast.success('Settings saved'); } catch (er) { toast.error(er.message); }
  };
  return (
    <form onSubmit={submit} data-testid={testId}>
      <PageHeader title={title} subtitle={subtitle} actions={<button type="submit" className="btn-primary" data-testid="settings-save-btn">Save changes</button>} />
      <div className="grid max-w-5xl gap-6 lg:grid-cols-2">{children(s, set)}</div>
    </form>
  );
}

export const Text = ({ s, set, k, label, hint, area, rows = 3, testId }) => (
  <Field label={label} hint={hint}>
    {area
      ? <textarea rows={rows} className="input font-mono text-xs" value={s[k] || ''} onChange={(e) => set({ [k]: e.target.value })} data-testid={testId} />
      : <input className="input" value={s[k] || ''} onChange={(e) => set({ [k]: e.target.value })} data-testid={testId} />}
  </Field>
);
