import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';
import { SiteShell } from '@/components/site-shell';

const body = Manrope({ subsets: ['latin'], variable: '--font-body' });
const display = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-display' });

export const metadata: Metadata = {
  title: 'Dr. Mahbubur Rahman Mollah College',
  description: 'Premium content-preserving rebuild of the DMRC website.',
  applicationName: 'DMRC',
  metadataBase: new URL('https://dmrc.edu.bd'),
  themeColor: '#07111f'
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${body.variable} ${display.variable} antialiased`}>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
