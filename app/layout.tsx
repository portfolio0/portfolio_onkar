import type { Metadata } from 'next';
import { Fraunces, Inter_Tight, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { NoiseOverlay } from '@/components/ui/NoiseOverlay';
import { CustomCursor } from '@/components/ui/CustomCursor';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
  title: 'Onkar Nanavare — Full Stack Developer | MERN · PHP · MySQL · React Native',
  description: 'Full Stack Developer with hands-on experience building web and mobile applications using MERN, PHP, MySQL, JavaScript, and React Native. Experienced in REST API development, database design, and responsive UI development.',
  keywords: ['Onkar Nanavare', 'Full Stack Developer', 'MERN Stack', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'PHP', 'MySQL', 'React Native', 'JavaScript', 'Tailwind CSS', 'Pune Developer'],
  authors: [{ name: 'Onkar Nanavare' }],
  creator: 'Onkar Nanavare',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://onkar.design',
    title: 'Onkar Nanavare — Full Stack Developer',
    description: 'Full Stack Developer specializing in MERN, PHP, MySQL, and React Native.',
    siteName: 'Onkar Nanavare Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Onkar Nanavare — Full Stack Developer',
    description: 'Full Stack Developer specializing in MERN, PHP, MySQL, and React Native.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${interTight.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="bg-[#0C0B0A] text-[#F6F3EC] antialiased selection:bg-[#E05A38] selection:text-[#0C0B0A] min-h-screen flex flex-col justify-between">
        <NoiseOverlay />
        <CustomCursor />
        <SmoothScroll>
          <Navbar />
          <main className="flex-1 w-full relative pt-20 md:pt-24">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
