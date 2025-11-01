import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navigation from '@/components/Navigation';
import FloatingButtons from '@/components/FloatingButtons';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Ganga Drilling Kano - Reliable Drilling & Water Solutions',
  description: 'Professional drilling and water solutions in Kanole drilling, pump installation, irrigation systems, and mining support services. Contact us for reliable water access solutions.',
  keywords: 'drilling Kano, borehole drilling, water pump installation, irrigation systems, mining drilling, water solutions Kano',
  authors: [{ name: 'Ganga Drilling Kano' }],
  openGraph: {
    title: 'Ganga Drilling Kano - Reliable Drilling & Water Solutions',
    description: 'Professional drilling and water solutions across Kano. Specialized in borehole drilling, pump installation, and mining support.',
    type: 'website',
    locale: 'en_US',
  },
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen bg-white text-gray-900 antialiased`}>
        <Navigation />
        <main className="pt-16">
          {children}
        </main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}