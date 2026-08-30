import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Bagus Ananda | Photographer & Videographer in Bali",
  description:
    "Professional photographer and videographer based in Bali with over eight years of experience. Specializing in events, weddings, and graduation photography.",
  openGraph: {
    title: "Bagus Ananda | Photographer & Videographer in Bali",
    description:
      "Professional photographer and videographer based in Bali with over eight years of experience. Specializing in events, weddings, and graduation photography.",
    type: "website",
    images: [
      {
        url: "/images/profile.png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    
      <html lang="en">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          {children}
        </body>
      </html>
    
    
  );
}
