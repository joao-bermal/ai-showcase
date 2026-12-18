import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

import { LangProvider } from '@/lib/i18n';

import './globals.css';

const inter = Inter({ variable: '--font-inter', subsets: ['latin'] });

export const metadata: Metadata = {
  title: { default: 'AI Showcase', template: '%s | AI Showcase' },
  description: 'AI demos for a fictional Brazilian distributor of electrical materials. All data is invented. Available in English and Portuguese.',
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en-US" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full">
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
