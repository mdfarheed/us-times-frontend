'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { authService } from '@/services/authService';
import { toast } from '@/components/common/Toast';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [mode, setMode] = useState('login');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setError('');
    try {
      if (mode === 'login') { await login(form.email, form.password); router.replace('/admin/dashboard'); }
      else { await authService.forgot(form.email); toast.success('If that email exists, a reset link has been sent.'); setMode('login'); }
    } catch (err) { setError(err.message); } finally { setBusy(false); }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-[#0B0F17] p-12 text-white lg:flex">
        <p className="font-serif text-4xl font-extrabold">The Biz Frontier</p>
        <div>
          <p className="kicker !text-red-400">Newsroom CMS</p>
          <p className="mt-4 max-w-md font-serif text-4xl font-bold leading-tight">Write, edit and publish the stories that matter — fast.</p>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">Authorized staff only</p>
      </div>
      <div className="flex items-center justify-center p-6">
        <form onSubmit={submit} className="w-full max-w-sm space-y-5" data-testid="login-form">
          <div>
            <h1 className="font-serif text-3xl font-extrabold">{mode === 'login' ? 'Sign in' : 'Reset password'}</h1>
            <p className="mt-1 text-sm text-muted">{mode === 'login' ? 'Access the The Biz Frontier newsroom.' : 'We’ll email you a secure reset link.'}</p>
          </div>
          <label className="block"><span className="label">Email</span><input type="email" required className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} data-testid="login-email-input" autoComplete="email" /></label>
          {mode === 'login' && <label className="block"><span className="label">Password</span><input type="password" required className="input" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} data-testid="login-password-input" autoComplete="current-password" /></label>}
          {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300" data-testid="login-error">{error}</p>}
          <button type="submit" disabled={busy} className="btn-primary w-full !py-3" data-testid="login-submit-button">{busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Send reset link'}</button>
          <button type="button" onClick={() => setMode(mode === 'login' ? 'forgot' : 'login')} className="w-full text-center text-sm text-muted hover:text-accent" data-testid="login-toggle-forgot">{mode === 'login' ? 'Forgot password?' : '← Back to sign in'}</button>
        </form>
      </div>
    </div>
  );
}
