'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setError(null);
    const res = await fetch('/api/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password }) });
    setPending(false);
    if (res.ok) router.replace('/');
    else setError(((await res.json().catch(() => ({}))) as { error?: string }).error ?? 'Não foi possível entrar.');
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <form onSubmit={submit} className="w-full max-w-sm rounded-xl border border-stone-200 bg-white p-6">
        <h1 className="text-lg font-semibold">Vitrine de IA</h1>
        <p className="mt-1 text-sm text-stone-500">Ambiente interno. Digite a senha de acesso.</p>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoFocus
          className="mt-4 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm outline-none focus:border-stone-900"
        />
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        <button disabled={pending || !password} className="mt-4 w-full rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">
          {pending ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
    </main>
  );
}
