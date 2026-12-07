import type { Metadata } from "next";
import "./globals.css";
import { businessConfig } from "@/content/config";

export const metadata: Metadata = {
  title: {
    default: "My Corbett Trip | Naturalist-Led Safaris & Forest Lodge Expeditions",
    template: "%s | My Corbett Trip",
  },
  description:
    "Private safari specialist for Jim Corbett National Park. Official jeep & canter safari permits, Dhikala Forest Rest House bookings, and registered 4x4 Gypsies.",
  metadataBase: new URL(`https://${businessConfig.domain}`),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "My Corbett Trip | Jim Corbett Jeep & Canter Safari Bookings",
    description:
      "Official jeep & canter safaris, Dhikala FRH permits, and transparent CTR fee breakdowns for Corbett Tiger Reserve.",
    siteName: "My Corbett Trip",
    locale: "en_IN",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col bg-riverstone text-ink antialiased selection:bg-tiger-ochre/20 selection:text-sal-forest">
        {children}
      </body>
    </html>
  );
}
