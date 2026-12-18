import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

import { LangProvider } from '@/lib/i18n';

import './globals.css';

const inter = Inter({ variable: '--font-inter', subsets: ['latin'] });

export const metadata: Metadata = {
  title: { default: 'Vitrine de IA | AI Showcase', template: '%s | AI Showcase' },
  description: 'Demos de IA aplicada a uma distribuidora fictícia. AI demos for a fictional Brazilian distributor. Dados inventados, invented data.',
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full">
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
