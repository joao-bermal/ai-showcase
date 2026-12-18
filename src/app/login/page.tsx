'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { Brand } from '@/components/brand';
import { LangToggle, useLang } from '@/lib/i18n';

export default function LoginPage() {
  const router = useRouter();
  const { t } = useLang();
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [pending, setPending] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setError(false);
    const res = await fetch('/api/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password }) });
    setPending(false);
    if (res.ok) router.replace('/');
    else setError(true);
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl border border-stone-200 bg-white p-7">
        <div className="flex items-center justify-between">
          <Brand />
          <LangToggle />
        </div>
        <h1 className="mt-8 text-2xl text-stone-900">{t({ pt: 'Showcase', en: 'Showcase' })}</h1>
        <p className="mt-1 text-sm text-stone-500">{t({ pt: 'Ambiente interno. Digite a senha de acesso.', en: 'Internal space. Enter the access password.' })}</p>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoFocus
          className="mt-4 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm outline-none focus:border-brand-600"
        />
        {error && <p className="mt-2 text-sm text-red-600">{t({ pt: 'Senha incorreta.', en: 'Wrong password.' })}</p>}
        <button disabled={pending || !password} className="mt-4 w-full rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">
          {pending ? t({ pt: 'Entrando...', en: 'Signing in...' }) : t({ pt: 'Entrar', en: 'Sign in' })}
        </button>
      </form>
    </main>
  );
}
