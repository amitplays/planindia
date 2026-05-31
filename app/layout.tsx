import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://planindia.travel"),
  title: {
    default: "Plan India — India, Entirely Taken Care Of",
    template: "%s · Plan India",
  },
  description:
    "A private, fully-managed way to experience India. Flights, palaces, guides, security and every detail handled — you simply arrive. Three levels of service, one quietly extraordinary country.",
  keywords: [
    "luxury India travel",
    "private India tours",
    "bespoke India journeys",
    "safe travel India",
    "concierge travel India",
  ],
  openGraph: {
    title: "Plan India — India, Entirely Taken Care Of",
    description:
      "A private, fully-managed way to experience India. Every detail handled — you simply arrive.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-ivory text-ink">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
