import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const elegance = localFont({
  src: "../../public/fonts/RoyaleElegance-Regular.ttf",
  variable: "--font-elegance",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sagar Nilgiri Products - Authentic Nilgiri Specialties",
  description: "Exclusive Nilgiri products including Oils, Tea, Spices, and Artisan Chocolates since 1967.",
};

import { PremiumBackground } from "@/components/ui/PremiumBackground";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} ${elegance.variable} antialiased selection:bg-primary/30`}
      >
        <PremiumBackground />
        {children}
      </body>
    </html>
  );
}
