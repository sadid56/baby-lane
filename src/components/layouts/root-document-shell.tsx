import type { Metadata, Viewport } from "next";
import { Inter, Hind_Siliguri } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { AppProvider } from "@/providers/app-provider";
import { getSiteUrl } from "@/lib/seo";
import "@/styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["bengali", "latin"],
  variable: "--font-hind-siliguri",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const rootViewport: Viewport = {
  themeColor: "#1F1521",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const rootMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Baby Lane | Little Steps, Brighter Days",
    template: "%s | Baby Lane",
  },
  description:
    "Shop 100% authentic baby products, newborn essentials, baby gear, feeding accessories, and kids care in Bangladesh. Trusted quality, fast delivery & cash on delivery from Baby Lane.",
  applicationName: "Baby Lane",
  authors: [{ name: "Baby Lane", url: siteUrl }],
  generator: "Next.js",
  keywords: [
    "Baby Lane",
    "Baby Lane BD",
    "online baby shop Bangladesh",
    "authentic baby products BD",
    "newborn essentials Bangladesh",
    "baby gear Dhaka",
    "baby feeding accessories",
    "cash on delivery baby products bd",
    "best baby store bd",
  ],
  referrer: "origin-when-cross-origin",
  creator: "Baby Lane",
  publisher: "Baby Lane",
  category: "shopping",
  classification: "Ecommerce Store",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      "en-US": siteUrl,
      "bn-BD": siteUrl,
    },
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    url: siteUrl,
    siteName: "Baby Lane",
    title: "Baby Lane | Little Steps, Brighter Days",
    description:
      "Shop 100% authentic baby products, newborn essentials, baby gear, feeding accessories, and kids care with fast delivery and trusted support from Baby Lane.",
    images: [
      {
        url: "/images/default.png",
        width: 1200,
        height: 630,
        alt: "Baby Lane | Little Steps, Brighter Days",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Baby Lane | Little Steps, Brighter Days",
    description:
      "Shop 100% authentic baby products, newborn essentials, baby gear, feeding accessories, and kids care with fast delivery and trusted support from Baby Lane.",
    site: "@babylanebd",
    creator: "@babylanebd",
    images: ["/images/default.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/brand-logo.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/brand-logo.png", sizes: "180x180", type: "image/png" }],
  },
};

const rootJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: "Baby Lane",
      alternateName: ["BabyLane", "Baby Lane Bangladesh", "Baby Lane Online Shop"],
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${siteUrl}/products?search={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
      inLanguage: ["en-US", "bn-BD"],
    },
    {
      "@type": ["OnlineStore", "Organization"],
      "@id": `${siteUrl}/#organization`,
      name: "Baby Lane",
      alternateName: "BabyLane",
      url: `${siteUrl}/`,
      logo: {
        "@type": "ImageObject",
        "@id": `${siteUrl}/#logo`,
        url: `${siteUrl}/logo.png`,
        caption: "Baby Lane Logo",
      },
      image: `${siteUrl}/images/default.png`,
      description:
        "Baby Lane is Bangladesh's trusted online store for 100% authentic baby products, newborn essentials, and baby care gear with cash on delivery and nationwide fast shipping.",
      priceRange: "৳৳",
      currenciesAccepted: "BDT",
      paymentAccepted: "Cash, bKash, Nagad, Card",
      areaServed: {
        "@type": "Country",
        name: "Bangladesh",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer service",
          availableLanguage: ["Bengali", "English"],
          areaServed: "BD",
        },
      ],
    },
  ],
};

export function RootDocumentShell({
  locale,
  includeRootJsonLd = false,
  children,
}: {
  locale: string;
  includeRootJsonLd?: boolean;
  children: React.ReactNode;
}) {
  const isBn = locale === "bn";
  const fontApp = isBn
    ? "var(--font-hind-siliguri), var(--font-inter), sans-serif"
    : "var(--font-inter), var(--font-hind-siliguri), sans-serif";

  return (
    <html
      lang={locale}
      data-locale={locale}
      className={`${inter.variable} ${hindSiliguri.variable}`}
      style={{ "--font-app": fontApp } as React.CSSProperties}
      suppressHydrationWarning
    >
      <body className={`antialiased ${isBn ? "font-bn" : "font-en"}`}>
        {includeRootJsonLd && (
          <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(rootJsonLd) }} />
        )}
        <AppRouterCacheProvider>
          <AppProvider>{children}</AppProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
