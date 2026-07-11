import type { Metadata } from "next";
import { DM_Sans, Bebas_Neue } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "FanFest 2026 — Content Creators, Join Us",
  description:
    "FanFest 2026 is calling on creators like you to be part of the biggest fan-powered event of the year. Share your world, grow your audience, and make history.",
  keywords: [
    "FanFest",
    "FanFest 2026",
    "creator event",
    "content creators",
    "fan festival",
    "creator convention",
    "influencer event",
  ],
  authors: [{ name: "FanFest 2026" }],
  openGraph: {
    title: "FanFest 2026 — Content Creators, Join Us",
    description:
      "The biggest fan-powered creator event of the year. August 14–16, 2026.",
    siteName: "FanFest 2026",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FanFest 2026 — Content Creators, Join Us",
    description:
      "The biggest fan-powered creator event of the year. August 14–16, 2026.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${dmSans.variable} ${bebasNeue.variable} antialiased bg-background text-foreground font-sans`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
