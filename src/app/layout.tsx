import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ServiceWorkerRegister } from "@/components/redotpay/ServiceWorkerRegister";

/*
 * Euclid Circular A — the official RedotPay brand typeface (served
 * from redotpay.com as "Redotpay-Regular/Bold.otf"). This is the exact
 * font the original app uses, so letterforms match 1:1.
 * Weight mapping with only 400/700 available:
 *   400/500 → Regular, 600/700/800 → Bold.
 */
const rdpFont = localFont({
  src: [
    { path: "./fonts/Redotpay-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/Redotpay-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-rdp",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  title: "RedotPay",
  description:
    "RedotPay — crypto card & payments. Spend USDT anywhere, send money worldwide.",
  applicationName: "RedotPay",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "RedotPay",
  },
  formatDetection: { telephone: false, email: false, address: false },
  icons: {
    icon: [{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="RedotPay" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icons/icon-192.png" />
      </head>
      <body
        className={`${rdpFont.variable} antialiased bg-black text-white`}
        style={{ backgroundColor: "#000" }}
      >
        {children}
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
