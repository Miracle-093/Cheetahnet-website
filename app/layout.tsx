import type { Metadata, Viewport } from "next";
import { Outfit, Geist_Mono } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MotionProvider, ScrollProgress } from "@/components/motion";
import { MobileActionBar } from "@/components/mobile-action-bar";
import "./globals.css";

// Outfit is the typeface already used on cheetahnet.co.ug, so the redesign stays on-brand.
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://cheetahnet-staging.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "CheetahNet | Unlimited Fibre Internet in Uganda", template: "%s | CheetahNet" },
  description: "Experience symmetric, unlimited fibre internet for homes, creators, gamers and businesses in Uganda — from UGX 75,000/month with same-day installation.",
  alternates: { canonical: "/" },
  openGraph: { title: "CheetahNet Fibre Internet", description: "Unlimited symmetric fibre internet starting from UGX 75,000 per month.", type: "website", url: "/" },
};

export const viewport: Viewport = { themeColor: "#010157" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${outfit.variable} ${mono.variable}`}>
      <body><MotionProvider><ScrollProgress /><Header />{children}<Footer /><MobileActionBar /></MotionProvider></body>
    </html>
  );
}
