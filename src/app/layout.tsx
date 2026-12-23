import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ServiceWorkerRegister } from "@/components/redotpay/ServiceWorkerRegister";
import { ThemeWatcher } from "@/components/redotpay/ThemeWatcher";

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

/*
 * Theme bootstrap — runs synchronously before first paint.
 * The original RedotPay app follows the system appearance:
 * white UI during the day, black UI at night. We mirror that by
 * toggling the `dark` class from `prefers-color-scheme` and by
 * adjusting the iOS status-bar style meta (black-translucent at
 * night, default during the day).
 */
const themeBootstrap = `(function(){try{
var d=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;
var el=document.documentElement;
if(d){el.classList.add('dark');}
var sb=document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
if(sb){sb.setAttribute('content',d?'black-translucent':'default');}
}catch(e){}})();`;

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
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Apply the system theme before anything paints (no flash). */}
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <meta name="apple-mobile-web-app-title" content="RedotPay" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icons/icon-192.png" />
      </head>
      <body className={`${rdpFont.variable} antialiased rdp-page`}>
        {children}
        <ServiceWorkerRegister />
        <ThemeWatcher />
      </body>
    </html>
  );
}
