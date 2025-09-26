import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Turkish Doner | Authentic Middle Eastern Flavours",
  description: "Experience authentic Turkish doner and Middle Eastern cuisine. Fresh ingredients, traditional recipes, and easy ordering via WhatsApp. Open daily from 4 PM to 11 PM.",
  keywords: ["Turkish Doner", "Middle Eastern Food", "Shawarma", "Authentic Turkish Cuisine", "Fresh Ingredients", "WhatsApp Ordering", "Turkish Restaurant"],
  authors: [{ name: "Turkish Doner" }],
  openGraph: {
    title: "Turkish Doner | Authentic Middle Eastern Flavours",
    description: "Authentic Turkish doner and Middle Eastern cuisine made with fresh ingredients and traditional recipes.",
    url: "https://turkish-doner.vercel.app",
    siteName: "Turkish Doner",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Turkish Doner | Authentic Middle Eastern Flavours",
    description: "Authentic Turkish doner and Middle Eastern cuisine made with fresh ingredients and traditional recipes.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
