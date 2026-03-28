import type { Metadata, Viewport } from "next";
import { PwaServiceWorker } from "@/components/PwaServiceWorker";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  title: "Sports Picks App",
  description: "Daily sports betting picks, confident AI scores, and analytics.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Sports Picks",
  },
  icons: {
    apple: "/icon-192x192.png",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <PwaServiceWorker />
        <Header />
        <main className="flex-1 overflow-y-auto pb-16 pt-4 px-4 bg-muted/20">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
