import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Outfit } from "next/font/google";
import { MotionProvider } from "@/components/animations/MotionProvider";
import { site } from "@/lib/site";
import "./globals.css";

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const brand = "The Brokers Club";
const title = `${brand}: private, verified network for UAE real estate brokers`;
const description =
  "A private professional club for verified real estate brokers in the UAE. Join as a founding member, use Discreet Mode and receive private offers from approved companies.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s · ${brand}` },
  description,
  keywords: [
    "real estate brokers club Dubai",
    "verified real estate brokers UAE",
    "hire real estate brokers Dubai",
    "private broker jobs Dubai",
    "business consultant Dubai",
    "business setup Dubai",
    "real estate business consultant Dubai",
    "real estate consultant Dubai",
    "startup advisor UAE",
    "company formation guidance Dubai",
    "CRM implementation Dubai",
  ],
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: "/",
    siteName: brand,
    title,
    description,
    images: [{ url: "/images/abdullah-portrait-office.jpg", width: 1254, height: 1254, alt: `${site.name}, founder of The Brokers Club` }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/abdullah-portrait-office.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#172d29",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${instrument.variable} ${outfit.variable} antialiased`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
