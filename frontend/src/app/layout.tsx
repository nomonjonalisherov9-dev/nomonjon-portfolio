import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/ThemeProvider';
import { AnimatedBackground } from '@/components/portfolio/AnimatedBackground';
import { MouseSpotlight } from '@/components/portfolio/MouseSpotlight';
import './globals.css';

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
    <html lang="uz" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600&family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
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
