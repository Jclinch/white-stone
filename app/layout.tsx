import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Nav from "../components/Nav";
import ScrollToTop from "../components/ScrollToTop";

export const metadata: Metadata = {
  title: "White Stone Corp | Global Money Movement",
  description:
    "White Stone Corp is a FinCEN-registered MSB providing cross-border payments, crypto settlements, FBO account structures, and B2B treasury solutions.",
  keywords: [
    "money services business",
    "cross-border payments",
    "FBO accounts",
    "crypto settlements",
    "business payments",
    "MSB compliance",
  ],
  authors: [{ name: "White Stone Corp" }],
  metadataBase: new URL("https://whitestonecorp.xyz"),
  openGraph: {
    title: "White Stone Corp | Global Money Movement",
    description:
      "Secure, compliant, and future-ready payments infrastructure for banks, fintechs, and corporates.",
    type: "website",
    url: "https://whitestonecorp.xyz",
    images: ["/WS-logo.png"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="relative bg-[#f6f8fc] text-slate-950 antialiased">
        <Nav />
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
