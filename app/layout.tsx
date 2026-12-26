import type { Metadata } from "next";
import { Open_Sans, Poppins } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/config";
import "./globals.css";

const heading = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const body = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "RegXtract — UK Vehicle History Check by Registration Number",
    template: "%s | RegXtract",
  },
  description:
    "Enter your UK registration number to get your vehicle's engine type, gearbox, make, model, weight, doors, fuel type and technical specifications in one report.",
  keywords: [
    "car check",
    "vehicle history check",
    "registration check",
    "number plate check",
    "UK car history",
    "RegXtract",
  ],
  openGraph: {
    title: "RegXtract — Know your car's full history",
    description:
      "UK vehicle reports by registration number: engine type, gearbox, make, model, weight, doors, fuel type and technical specifications.",
    url: site.url,
    siteName: site.name,
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RegXtract — UK Vehicle History Check",
    description: "Know your car's full history. Check by registration number at regxtract.com.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${heading.variable} ${body.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
