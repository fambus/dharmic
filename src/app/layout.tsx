import type { Metadata, Viewport } from 'next';
import './globals.css';
import { BottomNav } from '@/components/layout/BottomNav';

export const metadata: Metadata = {
  title: 'Dharmik - Your Personalized Religious Companion',
  description:
    'Personalized daily festivals, aartis, puja vidhis, and spiritual guidance based on your community and traditions',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#F97316',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-[#FFF8F0] antialiased">
        {children}
        <BottomNav />
      </body>
    </html>
  );
}
