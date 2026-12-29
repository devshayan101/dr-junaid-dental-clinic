import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import { MotionProvider } from '@/components/MotionProvider';
import './globals.css';

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
});

const sans = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Dr. Junaid Alam Khan — Dental Care Clinic & Implant Centre | Shahjahanpur',
  description:
    'Rated 5.0 stars by 281+ patients in Shahjahanpur. Dental Implants, Painless Root Canal Treatment (RCT), Ceramic Crowns & Family Dentistry opposite Old District Hospital, Bijlipura.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="font-sans antialiased selection:bg-gold-400/30 selection:text-navy-900">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
