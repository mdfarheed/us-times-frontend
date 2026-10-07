'use client';

import { useCallback, useEffect, useState } from 'react';
import Modal from '@/components/common/Modal';
import { PageHeader, Field, Toggle } from '@/components/admin/ui';
import { userService } from '@/services/postService';
import { toast } from '@/components/common/Toast';
import { ROLE_LABELS } from '@/constants';

const BLANK = { name: '', email: '', password: '', role: 'author', jobTitle: '', bio: '', isActive: true, avatar: { url: '' } };

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(null);
  const load = useCallback(() => userService.list().then(setUsers).catch((e) => toast.error(e.message)), []);
  useEffect(() => { load(); }, [load]);
  const s = (p) => setForm({ ...form, ...p });

  const save = async () => {
    const { _id, name, email, password, role, jobTitle, bio, isActive, avatar } = form;
    const body = { name, email, role, jobTitle, bio, isActive, avatar: { url: avatar?.url || '' }, ...(password ? { password } : {}) };
    try { if (_id) await userService.update(_id, body); else await userService.create({ ...body, password }); toast.success('User saved'); setForm(null); load(); } catch (e) { toast.error(e.message); }
  };
  const remove = async (u) => { if (window.confirm(`Delete ${u.name}?`)) { try { await userService.remove(u._id); load(); } catch (e) { toast.error(e.message); } } };

  return (
    <div data-testid="admin-users-page">
      <PageHeader title="Users" subtitle="Super Admin · Editor · Author" actions={<button type="button" className="btn-primary" onClick={() => setForm(BLANK)} data-testid="user-new-btn">Add user</button>} />
      <div className="card divide-y divide-hairline">
        {users.map((u) => (
          <div key={u._id} className="flex flex-wrap items-center gap-4 px-5 py-3" data-testid={`user-row-${u.slug}`}>
            <div className="min-w-0 flex-1"><p className="font-semibold">{u.name} {!u.isActive && <span className="text-xs text-red-600">(disabled)</span>}</p><p className="text-xs text-muted">{u.email} · {u.jobTitle}</p></div>
            <span className="rounded-full bg-subtle px-2 py-0.5 text-xs font-semibold">{ROLE_LABELS[u.role]}</span>
            <span className="text-xs text-muted">{u.postCount} posts</span>
            <button type="button" className="btn-ghost !py-1 text-xs" onClick={() => setForm({ ...u, password: '' })} data-testid={`user-edit-${u.slug}`}>Edit</button>
            <button type="button" className="btn-ghost !py-1 text-xs !text-red-600" onClick={() => remove(u)} data-testid={`user-delete-${u.slug}`}>Delete</button>
          </div>
        ))}
      </div>
      <Modal open={!!form} onClose={() => setForm(null)} title={form?._id ? 'Edit user' : 'New user'} testId="user-modal" footer={<button type="button" className="btn-primary" onClick={save} data-testid="user-save-btn">Save</button>}>
        {form && (
          <div className="space-y-3">
            <Field label="Name"><input className="input" value={form.name} onChange={(e) => s({ name: e.target.value })} data-testid="user-name-input" /></Field>
            <Field label="Email"><input type="email" className="input" value={form.email} onChange={(e) => s({ email: e.target.value })} data-testid="user-email-input" /></Field>
            <Field label={form._id ? 'New password (optional)' : 'Password'}><input type="password" className="input" value={form.password} onChange={(e) => s({ password: e.target.value })} data-testid="user-password-input" /></Field>
            <Field label="Role"><select className="input" value={form.role} onChange={(e) => s({ role: e.target.value })} data-testid="user-role-select">{Object.entries(ROLE_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></Field>
            <Field label="Job title"><input className="input" value={form.jobTitle || ''} onChange={(e) => s({ jobTitle: e.target.value })} /></Field>
            <Field label="Avatar URL (Cloudinary)"><input className="input" value={form.avatar?.url || ''} onChange={(e) => s({ avatar: { url: e.target.value } })} /></Field>
            <Field label="Bio"><textarea rows={3} className="input" value={form.bio || ''} onChange={(e) => s({ bio: e.target.value })} /></Field>
            <Toggle label="Active" checked={form.isActive} onChange={(v) => s({ isActive: v })} testId="user-active-toggle" />
          </div>
        )}
      </Modal>
    </div>
  );
}
