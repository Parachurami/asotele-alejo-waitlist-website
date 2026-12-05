import type { Metadata, Viewport } from "next";
import { Cinzel, Inter } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "700", "900"],
  variable: "--font-cinzel",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://events.juniordev.net"),
  title: "Àsótèlè-Àlèjó: Prophecies of a Stranger | Premiere Screening",
  description:
    "Join the guest list for the premiere screening of Àsótèlè-Àlèjó: Prophecies of a Stranger. Friday 18 December 2026, 4:00 PM, Youth Church Auditorium, Rumuolumeni, Port Harcourt.",
  openGraph: {
    title: "Àsótèlè-Àlèjó: Prophecies of a Stranger",
    description: "Premiere screening, Friday 18 December 2026 in Port Harcourt. Reserve your seat.",
    images: ["/logo.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#07050a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${inter.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
