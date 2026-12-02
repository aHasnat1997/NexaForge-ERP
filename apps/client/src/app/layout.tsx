import type { Metadata } from 'next';
import { Lexend } from 'next/font/google';
import './globals.css';
import { Providers } from '@/lib/providers';

const lexend = Lexend({
  subsets: ['latin'],
  variable: '--font-lexend',
  display: 'swap',
});

export const metadata: Metadata = {
  title: { default: 'NexaForge ERP', template: '%s | NexaForge ERP' },
  description:
    'Construction & Engineering Resource Management Platform — Project tracking, equipment management, HR & payroll, all in one place.',
  keywords: ['ERP', 'construction management', 'engineering', 'project management'],
  authors: [{ name: 'A.Hasnat' }],
  creator: 'A.Hasnat',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={lexend.variable}>
      <body className="font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
