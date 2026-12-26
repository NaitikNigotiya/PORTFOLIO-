import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const inter = localFont({
  src: './fonts/inter-latin-wght-normal.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-sans',
});

const jetbrainsMono = localFont({
  src: './fonts/jetbrains-mono-latin-wght-normal.woff2',
  weight: '100 800',
  display: 'swap',
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Naitik Nigotiya — Frontend Developer & Visual Designer',
  description:
    'Architectural monograph portfolio of Naitik Nigotiya — Computer Science student, Frontend Developer, and Visual Designer building resilient full-stack applications and interactive systems.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#F0F0F0',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased selection:bg-[#8F2424] selection:text-[#F0F0F0]">
        {children}
      </body>
    </html>
  );
}
