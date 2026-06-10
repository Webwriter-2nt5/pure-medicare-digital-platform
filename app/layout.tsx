import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Toaster } from '@/components/Toaster';
import dynamic from 'next/dynamic';
import Script from 'next/script';

const Footer = dynamic(() => import('@/components/Footer').then(mod => mod.Footer));
const WhatsAppButton = dynamic(() => import('@/components/WhatsAppButton').then(mod => mod.WhatsAppButton));

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Pure Medicare | Clinical Excellence in Dhaka',
  description: 'Dhaka\'s leading clinic for non-surgical hair and skin restoration. We combine cutting-edge technology with clinical expertise.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable} scroll-smooth`}>
      <head>
        {/* Preconnect to important domains */}
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body className="flex flex-col min-h-screen bg-background text-on-background" suppressHydrationWarning>
        <Toaster />
        <Navbar />
        <main id="root" className="flex flex-col flex-grow w-full pt-[88px]">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        
        {/* Third-party Analytics script deferred */}
        <Script 
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX" 
          strategy="afterInteractive" 
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXXXXX');
          `}
        </Script>
      </body>
    </html>
  );
}
