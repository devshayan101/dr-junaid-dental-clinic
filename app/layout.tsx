import type { Metadata } from 'next';
import { MotionProvider } from '@/components/MotionProvider';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dr. Junaid Alam Khan — Dental Care Clinic & Implant Centre | Shahjahanpur',
  description:
    'Rated 5.0 stars by 281+ patients in Shahjahanpur. Dental Implants, Painless Root Canal Treatment (RCT), Ceramic Crowns & Family Dentistry opposite Old District Hospital, Bijlipura.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600;1,700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased selection:bg-gold-400/30 selection:text-navy-900">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
