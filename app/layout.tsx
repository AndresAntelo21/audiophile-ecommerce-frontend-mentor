import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = { title: 'Audiophile | Premium audio equipment', description: 'Discover premium audio equipment at Audiophile.', icons: '/assets/favicon-32x32.png' };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
