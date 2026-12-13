import type { Metadata } from "next";
import { Geist_Mono, Outfit, Oxanium } from "next/font/google";
import "./globals.css";
import heroBg from "@/assets/images/hero-bg.jpg";
import { cn } from "@/lib/utils";
import { Analytics } from "@vercel/analytics/next"

const oxaniumHeading = Oxanium({ subsets: ["latin"], variable: "--font-heading" });

const outfit = Outfit({ subsets: ["latin"], variable: "--font-sans" });

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Senior software engineer building custom Manufacturing Execution Systems (MES), real-time machine monitoring, and custom software for manufacturers.";

export const metadata: Metadata = {
  title: "Aebbie Rontos · Custom MES & Software",
  description,
  openGraph: {
    title: "Aebbie Rontos · Custom MES & Software",
    description,
    images: [heroBg.src],
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("dark h-full scroll-smooth antialiased bg-black", geistMono.variable, "font-sans", outfit.variable, oxaniumHeading.variable)}
    >
      <body className="min-h-full flex flex-col bg-transparent">{children}</body>
      <Analytics/>
    </html>
  );
}
