import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Motion } from "@/components/reveal";
import { ButtonGlow } from "@/components/button-glow";
import { siteOrigin } from "@/lib/metadata";
import "./globals.css";

const cormorant = localFont({ src: [
  { path: "../../public/fonts/cormorant-garamond-latin.woff2", weight: "300 700", style: "normal" },
  { path: "../../public/fonts/cormorant-garamond-latin-italic.woff2", weight: "300 700", style: "italic" },
], variable: "--font-serif", display: "swap" });
const jost = localFont({ src: "../../public/fonts/jost-latin.woff2", weight: "100 900", variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  ...(siteOrigin ? { metadataBase: new URL(siteOrigin) } : { metadataBase: new URL("http://localhost:3000") }),
  title: { default: "Upul’s International | A Legacy, Tailored by Hand", template: "%s | Upul’s International" },
  description: "Discover Upul’s International, a Sri Lankan tailoring house shaped by approximately three decades of personal dedication to the craft.",
  applicationName: "Upul’s International",
  icons: { icon: "/media/brand/upuls-international-logo.jpg", apple: "/media/brand/upuls-international-logo.jpg" },
  twitter: { card: "summary_large_image" },
  robots: { index: Boolean(siteOrigin), follow: Boolean(siteOrigin) },
};
export const viewport: Viewport = { themeColor: "#111B2B" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${cormorant.variable} ${jost.variable}`}><body><ButtonGlow /><a className="skip-link" href="#main-content">Skip to content</a><Header /><main id="main-content" tabIndex={-1}><Motion>{children}</Motion></main><Footer /></body></html>;
}
