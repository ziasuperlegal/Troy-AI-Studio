import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "Troy's What Up Dog — Mobile Dog Grooming & Training",
  description:
    'Calm, one-on-one mobile dog grooming and dog training in Scottsdale & Phoenix, AZ.',
  openGraph: {
    title: "Troy's What Up Dog — Mobile Dog Grooming & Training",
    description:
      'Calm, one-on-one mobile dog grooming and dog training in Scottsdale & Phoenix, AZ.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Troy's What Up Dog — Mobile Dog Grooming & Training",
    description:
      'Calm, one-on-one mobile dog grooming and dog training in Scottsdale & Phoenix, AZ.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700&family=Courier+Prime:wght@400;700&family=Fredoka:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-light-surface text-light-on-surface font-body min-h-screen flex flex-col pb-20 md:pb-0 antialiased overflow-x-hidden"
      >
        {children}
      </body>
    </html>
  );
}
