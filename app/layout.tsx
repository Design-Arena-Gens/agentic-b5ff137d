import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

export const metadata: Metadata = {
  title: "ChatPT Atlas | Curated AI Prompt Library",
  description:
    "Discover expertly crafted prompt templates for product teams. Filter by goal, tone, and format to accelerate your AI-assisted workflows.",
  metadataBase: new URL("https://agentic-b5ff137d.vercel.app"),
  openGraph: {
    title: "ChatPT Atlas",
    description:
      "A curated atlas of prompt templates for product teams, marketers, and builders.",
    url: "https://agentic-b5ff137d.vercel.app",
    siteName: "ChatPT Atlas",
    images: [
      {
        url: "/og-cover.svg",
        alt: "ChatPT Atlas Open Graph Cover"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "ChatPT Atlas | Prompt Playbooks",
    description:
      "Explore proven AI prompt templates across product discovery, strategy, and growth.",
    images: ["/og-cover.svg"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
