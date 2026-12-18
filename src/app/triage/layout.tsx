import type { Metadata } from 'next';

import { TriageStoreProvider } from '@/lib/store';

import { TriageNav } from './TriageNav';

export const metadata: Metadata = { title: 'Caixa de entrada' };

export default function TriageLayout({ children }: LayoutProps<'/triage'>) {
  return (
    <TriageStoreProvider>
      <TriageNav />
      <main className="mx-auto max-w-7xl px-6 py-6">{children}</main>
    </TriageStoreProvider>
  );
}
