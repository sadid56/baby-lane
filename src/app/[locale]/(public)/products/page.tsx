import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/seo";
import ShopPage from "./_components/products-page-client";

const siteUrl = getSiteUrl();

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isBn = locale === "bn";

  const title = isBn
    ? "সকল বেবি প্রোডাক্ট | Baby Lane"
    : "All Products - Baby Essentials & Care | Baby Lane";

  const description = isBn
    ? "বাংলাদেশে ১০০% অথেনটিক বেবি প্রোডাক্টের বিশাল কালেকশন। ফিল্টার করুন নবজাতকের সামগ্রী, বেবি গিয়ার ও কেয়ার আইটেম ক্যাটাগরি ও বাজেট অনুযায়ী।"
    : "Explore our complete collection of 100% authentic baby products in Bangladesh. Filter newborn essentials, baby gear, feeding items, and kids care by category and price.";

  const canonicalUrl = isBn ? `${siteUrl}/bn/products` : `${siteUrl}/products`;

  return {
    title,
    description,
    keywords: [
      "all baby products Bangladesh",
      "authentic baby items online",
      "baby shop BD",
      "newborn essentials collection",
      "baby care Bangladesh",
      "baby gear store",
      "Baby Lane products",
    ],
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${siteUrl}/products`,
        bn: `${siteUrl}/bn/products`,
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Baby Lane",
      locale: isBn ? "bn_BD" : "en_US",
      type: "website",
      images: [
        {
          url: `${siteUrl}/images/default.png`,
          width: 1200,
          height: 630,
          alt: "All Products - Baby Lane Baby Store",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteUrl}/images/default.png`],
    },
  };
}

export default async function ProductsPage({ params }: Props) {
  const { locale } = await params;
  const isBn = locale === "bn";
  const currentUrl = isBn ? `${siteUrl}/bn/products` : `${siteUrl}/products`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${currentUrl}#webpage`,
        url: currentUrl,
        name: isBn ? "সকল বেবি প্রোডাক্ট | Baby Lane" : "All Products - Baby Essentials & Care | Baby Lane",
        description: isBn
          ? "বাংলাদেশে ১০০% অথেনটিক ও নিরাপদ বেবি প্রোডাক্টের বিশাল কালেকশন।"
          : "Explore our complete collection of 100% authentic baby products in Bangladesh with trusted quality and fast delivery.",
        isPartOf: {
          "@id": `${siteUrl}/#website`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${currentUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: isBn ? "হোম" : "Home",
            item: isBn ? `${siteUrl}/bn/` : `${siteUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: isBn ? "পণ্যসমূহ" : "Products",
            item: currentUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ShopPage />
    </>
  );
}
