import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { siteConfig } from "@/config/siteConfig";
import { QuoteProvider } from "@/components/QuoteProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { QuoteDialog } from "@/components/QuoteDialog";
import { LanguagePrompt, T } from "@/components/Language";
import { ChatBot } from "@/components/ChatBot";
import { LocalBusinessJsonLd } from "@/components/JsonLd";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Janitorial & Cleaning Supplies Distributor`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: ["janitorial supplies Philippines", "cleaning supplies Metro Manila", "mop", "broom", "trash bags wholesale", "floor pads", "Klynstar"],
  openGraph: {
    type: "website",
    locale: "en_PH",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Janitorial & Cleaning Supplies`,
    description: siteConfig.description,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#263021", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-PH" className={`${bricolage.variable} ${figtree.variable}`}>
      <body className="min-h-screen">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-forest focus:text-white focus:px-4 focus:py-2 focus:text-paper">
          <T en="Skip to content" tl="Lumaktaw sa nilalaman" />
        </a>
        <QuoteProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <ChatBot />
          <LanguagePrompt />
          <QuoteDialog />
        </QuoteProvider>
        <LocalBusinessJsonLd />
      </body>
    </html>
  );
}
