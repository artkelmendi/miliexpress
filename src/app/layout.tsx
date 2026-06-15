import type { Metadata, Viewport } from "next";
import { Playfair_Display, Lora, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Ad } from "@/components/Ad";

// Display: elegant high-contrast Didone for the masthead & headlines.
const display = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  style: ["normal", "italic"],
});

// Body serif: warm, readable, a touch calligraphic.
const serif = Lora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
  style: ["normal", "italic"],
});

// UI sans: modern, friendly geometric for labels, meta & buttons.
const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: {
    default: "MILIEXPRESS — Gazetë e pavarur · Lajme që kanë rëndësi",
    template: "%s · MILIEXPRESS",
  },
  description:
    "MILIEXPRESS — gazetë e pavarur. Lajme nga politika, ekonomia, bota, sporti, teknologjia dhe kultura, me saktësi dhe thellësi.",
  applicationName: "MILIEXPRESS",
  authors: [{ name: "MILIEXPRESS" }],
  keywords: [
    "lajme",
    "gazetë",
    "Kosovë",
    "Shqipëri",
    "politikë",
    "ekonomi",
    "sport",
    "botë",
  ],
  openGraph: {
    title: "MILIEXPRESS — Gazetë e pavarur",
    description: "Lajme që kanë rëndësi — politikë, ekonomi, botë, sport, kulturë.",
    type: "website",
    locale: "sq_AL",
    siteName: "MILIEXPRESS",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FBF9F3",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sq" className={`${display.variable} ${serif.variable} ${sans.variable}`}>
      <body className="min-h-screen font-serif">
        <a href="#main" className="skip-link">
          Kalo te përmbajtja
        </a>
        <Header />
        <main id="main">{children}</main>
        {/* Site-wide bottom leaderboard */}
        <div className="mx-auto max-w-wrap px-4 pb-4 pt-12 sm:px-6">
          <Ad format="leaderboard" />
        </div>
        <Footer />
      </body>
    </html>
  );
}
