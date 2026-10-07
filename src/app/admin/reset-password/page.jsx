'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { authService } from '@/services/authService';
import { toast } from '@/components/common/Toast';

function ResetForm() {
  const token = useSearchParams().get('token') || '';
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    try { await authService.reset(token, password); toast.success('Password updated. Please sign in.'); router.replace('/admin/login'); } catch (err) { setError(err.message); }
  };
  return (
    <form onSubmit={submit} className="mx-auto mt-24 max-w-sm space-y-4 p-6" data-testid="reset-form">
      <h1 className="font-serif text-3xl font-extrabold">Choose a new password</h1>
      <input type="password" minLength={8} required className="input" placeholder="New password (min 8 chars)" value={password} onChange={(e) => setPassword(e.target.value)} data-testid="reset-password-input" />
      {error && <p className="text-sm text-red-600" data-testid="reset-error">{error}</p>}
      <button className="btn-primary w-full" type="submit" data-testid="reset-submit">Update password</button>
    </form>
  );
}

export default function ResetPasswordPage() {
  return <Suspense><ResetForm /></Suspense>;
}
