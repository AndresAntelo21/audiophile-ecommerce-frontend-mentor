import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Audiophile | Premium audio equipment',
  description: 'Discover premium audio equipment at Audiophile.',
  icons: {
    icon: [
      { url: '/isotipo-audiophile.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
