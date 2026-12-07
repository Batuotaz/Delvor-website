import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "./components/Navbar";
import HomeSectionLink from "./components/HomeSectionLink";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://delvor.lt"),
  title: { default: "Delvor | Free Google Maps visibility audit", template: "%s | Delvor" },
  description: "Request a free Google Maps audit to see where you rank, how nearby competitors appear, and what to improve first.",
  applicationName: "Delvor",
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "https://delvor.lt", siteName: "Delvor", title: "Delvor | Free Google Maps visibility audit", description: "See how customers find your business on Google Maps and where you can improve.", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Delvor Google Maps visibility audit" }] },
  twitter: { card: "summary_large_image", title: "Delvor | Free Google Maps visibility audit", description: "See how customers find your business on Google Maps and where you can improve.", images: ["/og-image.png"] },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon.png", sizes: "48x48", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#07100f" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth"><body><Navbar />{children}<footer className="site-footer"><div className="section-shell footer-grid"><div><Link className="wordmark" href="/"><Image className="brand-logo footer-brand-logo" src="/delvor-logo-light.png" alt="DELVOR" width={1881} height={414} /></Link><p className="footer-note">Helping local businesses get found on Google Maps.</p></div><div className="footer-links"><div><p className="footer-label">Explore</p><HomeSectionLink href="#why-maps">Why Maps</HomeSectionLink><HomeSectionLink href="#how-it-works">How It Works</HomeSectionLink><HomeSectionLink href="#faq">FAQ</HomeSectionLink><HomeSectionLink href="#free-audit">Free maps audit</HomeSectionLink><Link href="/contact">Contact</Link></div><div><p className="footer-label">Legal</p><Link href="/privacy-policy">Privacy policy</Link><Link href="/terms">Terms</Link><Link href="/cookie-policy">Cookies</Link></div></div><div className="footer-business"><p className="footer-label">Business enquiries</p><a href="mailto:paulius@delvor.lt">paulius@delvor.lt</a></div></div><div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} Delvor</span><span>English</span></div></footer></body></html>;
}
