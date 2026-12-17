import "./globals.css";

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import Footer from "@/components/footer";
import Header from "@/components/header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ldgni.io"),
  title: {
    default: "Luca Di Gianni",
    template: "%s | Luca Di Gianni",
  },
  description: "IT Technician, developer and tech enthusiast",
  openGraph: {
    type: "website",
    siteName: "Luca Di Gianni",
  },
};

// Re-render static pages daily so the footer year stays current.
export const revalidate = 86400;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        <div className="mx-auto max-w-lg p-4 sm:py-12 lg:py-20">
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
