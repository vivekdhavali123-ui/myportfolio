import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { portfolioData } from '@/lib/data';
import './globals.css';

const generalSansFallback = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-general-sans',
  display: 'swap',
});

const cabinetGroteskFallback = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-cabinet-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${portfolioData.profile.fullName} — ${portfolioData.profile.role}`,
  description:
    'Portfolio of Vivek Dhavali — Data Scientist & AI/ML Engineer specializing in LSTM forecasting, predictive maintenance, RAG assistants, and multi-agent workflows.',
  openGraph: {
    title: `${portfolioData.profile.fullName} — ${portfolioData.profile.role}`,
    description:
      'Applied machine learning, deep learning forecasting, and generative AI systems built for production reliability.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${generalSansFallback.variable} ${cabinetGroteskFallback.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,700&f[]=cabinet-grotesk@400,500,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
