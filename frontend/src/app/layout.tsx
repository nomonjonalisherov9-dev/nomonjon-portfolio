import type { Metadata } from 'next';
import { Fira_Code, Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { ThemeProvider } from '@/components/ThemeProvider';
import { AnimatedBackground } from '@/components/portfolio/AnimatedBackground';
import { MouseSpotlight } from '@/components/portfolio/MouseSpotlight';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-jakarta',
});

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
});

const fira = Fira_Code({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-fira',
});

export const metadata: Metadata = {
  title: "No'monjon Alisherov — Web Developer",
  description: "No'monjon Alisherov — Web Developer. Zamonaviy, tez va ishonchli veb-saytlar.",
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="uz"
      data-theme="dark"
      suppressHydrationWarning
      className={`${jakarta.variable} ${inter.variable} ${fira.variable}`}
    >
      <body className="antialiased min-h-screen">
        <ThemeProvider>
          <AnimatedBackground />
          <MouseSpotlight />
          <div className="relative z-10">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
