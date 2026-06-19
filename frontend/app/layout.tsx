import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/components/Providers';
import { AppShell } from '@/components/AppShell';

export const metadata: Metadata = {
  title: "IQ's Invest | Investment Portfolio",
  description: 'Track stocks, mutual funds, gold, SIPs, FD, RD and portfolio growth in one dashboard.',
  icons: {
    icon: '/puppy-icon.svg',
    shortcut: '/puppy-icon.svg',
    apple: '/puppy-icon.svg',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
