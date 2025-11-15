import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Apple (Indonesia)",
  description: "Tiruan situs web Apple Indonesia.",
  icons: {
    icon: `data:image/svg+xml;base64,${btoa(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 125" fill="white">
        <path d="M50.1,18.8c-5.8,0-11.2,2.6-15.1,7.2c-3.5,4.1-5.6,9.3-5.6,15c0,6,2.3,11.5,6.3,15.9c3.7,4,8.8,6.4,14.3,6.4c0.9,0,1.8-0.1,2.7-0.2c-0.1-1.3-0.2-2.6-0.2-3.9c0-5.1,1.8-9.8,5-13.5c3.2-3.7,7.5-5.9,12.3-5.9c0.8,0,1.6,0.1,2.4,0.2c0.3-1.4,0.5-2.8,0.5-4.3c0-6-2.3-11.5-6.3-15.9C61.4,21.3,56,18.8,50.1,18.8z M82.7,35.3c-2.3-3.3-5.2-5.9-8.5-7.6c3.6-5.1,5.8-11.1,5.8-17.7c0-7.3-3-13.9-8.1-18.7C67,1.4,59.3,0,50.1,0c-9.2,0-17,2.4-23.2,7.2c-5.1,4-8.3,9.1-9.6,14.7c-2.1-0.9-4.3-1.4-6.6-1.4c-9.6,0-17.4,7.8-17.4,17.4c0,9.6,7.8,17.4,17.4,17.4c0.3,0,0.6,0,0.9,0c1.8,9,6.7,16.7,14,22.3c-3.1,4.3-4.9,9.4-4.9,14.9c0,7.3,3,13.9,8.1,18.7c4.8,3.9,10.9,6.2,17.5,6.2c9.2,0,17-2.4,23.2-7.2c5.1-4,8.3-9.1,9.6-14.7c2.1,0.9,4.3,1.4,6.6,1.4c9.6,0,17.4-7.8,17.4-17.4C99.8,44.7,92.5,37.3,82.7,35.3z"/>
      </svg>
    `)}`,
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
        {children}
      </body>
    </html>
  );
}
