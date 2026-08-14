import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { business, defaultOgImage, siteUrl } from "@/lib/site";
import { organizationJsonLd } from "@/lib/structured-data";
import { JsonLd } from "@/components/json-ld";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const defaultTitle =
  "Chimney Cleaning Gold Coast | Sweeps, Repairs & Installation";
const defaultDescription =
  "Gold Coast chimney sweeps and fireplace specialists. Chimney and flue cleaning, fireplace installation, pizza oven cleaning, repairs and safety checks across the Gold Coast, Tweed and Hinterland.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${business.name}`,
  },
  description: defaultDescription,
  keywords: [
    "chimney cleaning Gold Coast",
    "chimney sweep Gold Coast",
    "fireplace installation Gold Coast",
    "pizza oven cleaning Gold Coast",
    "flue cleaning Tweed Heads",
    "wood heater installation Gold Coast",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: business.name,
    title: defaultTitle,
    description: defaultDescription,
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [defaultOgImage.url],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-AU"
      // The inline script below adds `js` to this element's class list before
      // hydration, so the server and client markup differ here by design.
      suppressHydrationWarning
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        {/*
          Marks the document as scripted before first paint. Every hidden
          scroll-reveal state in globals.css is scoped to `.js`, so a visitor or
          crawler without JavaScript gets the fully rendered page instead of
          blank sections.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js')`,
          }}
        />
        <JsonLd data={organizationJsonLd()} />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-sea-900 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
