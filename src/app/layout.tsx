import type { Metadata } from 'next';
import { Fraunces, IBM_Plex_Sans } from 'next/font/google';

import { LangProvider } from '@/lib/i18n';

import './globals.css';

const fraunces = Fraunces({ variable: '--font-fraunces', subsets: ['latin'] });
const plex = IBM_Plex_Sans({ variable: '--font-plex', subsets: ['latin'], weight: ['400', '500', '600'] });

export const metadata: Metadata = {
  title: { default: 'Next | Showcase', template: '%s | Next' },
  description: 'Next business consulting: working demos on fictional companies, one Brazilian and one American. All data is invented. Available in English and Portuguese.',
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en-US" className={`${fraunces.variable} ${plex.variable} h-full antialiased`}>
      <body className="min-h-full">
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
