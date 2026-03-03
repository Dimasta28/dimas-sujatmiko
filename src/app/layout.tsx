import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { LanguageProvider } from "@/components/LanguageProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Dimas Sujatmiko - Web Developer & Digital Creator",
  description: "Portfolio of Dimas Sujatmiko, a web developer and digital creator specializing in Next.js, React, and UI/UX design. Also a photography enthusiast.",
  openGraph: {
    title: 'Dimas Sujatmiko - Web Developer & Digital Creator',
    description: 'Explore the portfolio of a passionate web developer and digital creator.',
    url: 'https://example.com', // Ganti dengan domain Anda
    siteName: 'Dimas Sujatmiko Portfolio',
    images: [
      {
        url: 'https://firebasestorage.googleapis.com/v0/b/studio-766066183-68f1e.firebasestorage.app/o/Portosaya%2Ffoto%20profil%20dimas%20sujatmiko-d7666e2e-5e17-4e70-9814-2dd0576fb1fd.jpg?alt=media&token=019f95df-5397-4335-bdbc-b3a3620ff6c0',
        width: 1200,
        height: 630,
        alt: 'Dimas Sujatmiko Profile Picture',
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dimas Sujatmiko - Web Developer & Digital Creator',
    description: 'Explore the portfolio of a passionate web developer and digital creator.',
    images: ['https://firebasestorage.googleapis.com/v0/b/studio-766066183-68f1e.firebasestorage.app/o/Portosaya%2Ffoto%20profil%20dimas%20sujatmiko-d7666e2e-5e17-4e70-9814-2dd0576fb1fd.jpg?alt=media&token=019f95df-5397-4335-bdbc-b3a3620ff6c0'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn("min-h-screen bg-background font-sans antialiased", inter.variable)}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
