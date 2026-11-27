import type { Metadata } from "next";
import { EB_Garamond, Figtree } from "next/font/google";
import "./globals.css";

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kalai Pechu (Art Spoken) — Voice-First Commerce for Bharat",
  description: "Zero-keyboard commerce engine turning artisan regional spoken stories into global luxury listings, ONDC schemas, and export-ready packaging tags in 60 seconds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${ebGaramond.variable} ${figtree.variable}`}>
      <body className="font-sans bg-[#FBF9F5] text-[#1E2922] antialiased selection:bg-[#0F4A40] selection:text-[#FFFFEB]">
        {children}
      </body>
    </html>
  );
}
