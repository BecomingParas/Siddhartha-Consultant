import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Siddhartha Architect & Consultant | Architecture, Engineering & Construction',
  description: 'Thoughtful architecture, dependable engineering and quality construction. Based in Butwal, Nepal.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '192x192' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
