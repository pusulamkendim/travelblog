import type { Metadata } from "next";
import { WebSiteJsonLd, PersonJsonLd } from "@/components/JsonLd";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://pusulamkendim.com"),
  title: {
    template: "%s | Pusulam Kendim",
    default: "Pusulam Kendim | Seyahat Gunlugu",
  },
  description:
    "Necip'in seyahat gunlugu. Asya, Guneydogu Asya ve otesine yolculuklar, gezi rehberleri, interaktif harita ve blog yazilari.",
  keywords: [
    "seyahat",
    "gezi",
    "seyahat gunlugu",
    "gezi rehberi",
    "Asya",
    "Guneydogu Asya",
    "Hindistan",
    "Tayland",
    "Vietnam",
    "dijital gocebe",
    "travel blog",
    "backpacking",
    "pusulam kendim",
  ],
  authors: [{ name: "Necip", url: "https://pusulamkendim.com" }],
  creator: "Necip",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://pusulamkendim.com",
    siteName: "Pusulam Kendim",
    title: "Pusulam Kendim | Seyahat Gunlugu",
    description:
      "Necip'in seyahat gunlugu. Gezi rehberleri, interaktif harita ve blog yazilari.",
    images: [
      {
        url: "/og-default.png",
        width: 1200,
        height: 630,
        alt: "Pusulam Kendim - Seyahat Gunlugu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pusulam Kendim | Seyahat Gunlugu",
    description:
      "Necip'in seyahat gunlugu. Gezi rehberleri, interaktif harita ve blog yazilari.",
    images: ["/og-default.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="h-full antialiased scroll-smooth">
      <body className="min-h-full bg-background text-foreground">
        <WebSiteJsonLd />
        <PersonJsonLd />
        {children}
      </body>
    </html>
  );
}
