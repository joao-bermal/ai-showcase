import type { Metadata } from 'next';

import { ReceptionistNav } from './ReceptionistNav';

export const metadata: Metadata = { title: 'Front desk' };

export default function ReceptionistLayout({ children }: LayoutProps<'/receptionist'>) {
  return (
    <>
      <ReceptionistNav />
      <main className="mx-auto max-w-7xl px-6 py-6">{children}</main>
    </>
  );
}
