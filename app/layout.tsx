import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "./lib/site";
import SiteAnalytics from "./components/SiteAnalytics";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Share images come from the opengraph-image.tsx / twitter-image.tsx files
  // (app/lib/og-card.tsx); this root pair is the fallback for every page.
  openGraph: {
    type: "website",
    siteName: "DashClue",
  },
  twitter: { card: "summary_large_image" },
  title: {
    default: "DashClue",
    template: "%s | DashClue",
  },
  description: "AI car diagnostics and repair guidance assistant.",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico?v=2" },
      { url: "/icon1.png?v=2", type: "image/png" },
      { url: "/icon0.svg?v=2", type: "image/svg+xml" },
    ],
    shortcut: ["/favicon.ico?v=2"],
    apple: [{ url: "/apple-icon.png?v=2" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#7fa9bf",
  // Lets the mobile nav pad itself for the iPhone home indicator.
  viewportFit: "cover",
};

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        {children}
        {process.env.ON_VERCEL && <SiteAnalytics />}
      </body>
    </html>
  );
}
