import type { Metadata } from 'next';
import './globals.css';
import Providers from '@/lib/providers';

export const metadata: Metadata = {
  title: { default: 'NexaForge ERP', template: '%s | NexaForge ERP' },
  description:
    'Enterprise Construction & Marine Resource Management Platform — Projects, Heavy Equipment Fleet, Workforce, and Financial Control.',
  icons: {
    icon: '/brand/icon-logo.svg',
    shortcut: '/brand/icon-logo.svg',
    apple: '/brand/icon-logo.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ fontFamily: "'Lexend', system-ui, -apple-system, sans-serif" }}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
