import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/seo";
import LandingPage from "./_components/home-page-client";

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
    ? "Baby Lane | সেরা বেবি প্রোডাক্ট শপ বাংলাদেশ"
    : "Baby Lane | Little Steps, Brighter Days";

  const description = isBn
    ? "বাংলাদেশে ১০০% অথেনটিক বেবি প্রোডাক্ট, নবজাতকের প্রয়োজনীয় সামগ্রী, বেবি গিয়ার ও কেয়ার আইটেম কিনুন নির্ভরযোগ্য কোয়ালিটি ও দ্রুত ক্যাশ অন ডেলিভারি সহ।"
    : "Shop 100% authentic baby products, newborn essentials, baby gear, feeding accessories, and kids care in Bangladesh. Enjoy trusted quality and fast nationwide delivery.";

  const canonicalUrl = isBn ? `${siteUrl}/bn/` : `${siteUrl}/`;

  return {
    title,
    description,
    keywords: [
      "baby shop Bangladesh",
      "authentic baby products Dhaka",
      "newborn essentials BD",
      "baby care products Bangladesh",
      "baby feeding accessories",
      "online baby store BD",
      "Baby Lane",
      "Baby Lane BD",
      "baby gear online Bangladesh",
      "best baby shop online",
    ],
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${siteUrl}/`,
        bn: `${siteUrl}/bn/`,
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
          alt: "Baby Lane - Premium Baby Products Store in Bangladesh",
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

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  const isBn = locale === "bn";
  const currentUrl = isBn ? `${siteUrl}/bn/` : `${siteUrl}/`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: currentUrl,
        name: "Baby Lane",
        alternateName: ["BabyLane", "Baby Lane Bangladesh"],
        description: isBn
          ? "বাংলাদেশে অথেনটিক বেবি প্রোডাক্ট, নবজাতকের সামগ্রী ও বেবি কেয়ারের নির্ভরযোগ্য অনলাইন শপ।"
          : "Official online store for authentic baby products, newborn essentials, and baby care items in Bangladesh.",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${siteUrl}/products?search={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
        inLanguage: isBn ? "bn-BD" : "en-US",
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
          "Discover safe, gentle, and authentic baby products designed for your little one. Quality meets care at Baby Lane with trusted support and nationwide delivery.",
        priceRange: "৳৳",
        currenciesAccepted: "BDT",
        paymentAccepted:
          "Cash on Delivery, Mobile Banking (bKash, Nagad), Credit Card, Debit Card",
        address: {
          "@type": "PostalAddress",
          addressCountry: "BD",
          addressRegion: "Dhaka",
          addressLocality: "Dhaka",
        },
        areaServed: {
          "@type": "Country",
          name: "Bangladesh",
        },
        sameAs: [
          "https://www.facebook.com/babylanebd",
          "https://www.youtube.com/@babylanebd",
          "https://www.instagram.com/babylanebd",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          availableLanguage: ["English", "Bengali"],
        },
      },
      {
        "@type": "WebPage",
        "@id": `${currentUrl}#webpage`,
        url: currentUrl,
        name: isBn
          ? "Baby Lane | সেরা বেবি প্রোডাক্ট শপ বাংলাদেশ"
          : "Baby Lane | Little Steps, Brighter Days",
        isPartOf: {
          "@id": `${siteUrl}/#website`,
        },
        about: {
          "@id": `${siteUrl}/#organization`,
        },
        description: isBn
          ? "বাংলাদেশে অথেনটিক বেবি প্রোডাক্ট, নবজাতকের গোসল, নেইল কেয়ার ও শীতের সুরক্ষা সামগ্রী সেরা মূল্যে ও দ্রুত ডেলিভারিতে কিনুন।"
          : "Explore safe, problem-solving baby care essentials, newborn bath gear, nail trimmers, and winter warmth items in Bangladesh with trusted delivery.",
        inLanguage: isBn ? "bn-BD" : "en-US",
      },
      {
        "@type": "FAQPage",
        "@id": `${currentUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: isBn ? "আপনাদের পণ্যগুলো কি ১০০% অরিজিনাল?" : "Are your products 100% authentic?",
            acceptedAnswer: {
              "@type": "Answer",
              text: isBn
                ? "অবশ্যই। আমরা প্রতিটি পণ্য সরাসরি অনুমোদিত আন্তর্জাতিক প্রস্তুতকারক ও বিশ্বস্ত ডিস্ট্রিবিউটরদের থেকে সংগ্রহ করি।"
                : "Absolutely. We source our products directly from authorized global manufacturers and trusted distributors to ensure 100% authenticity for everything we sell.",
            },
          },
          {
            "@type": "Question",
            name: isBn ? "ডেলিভারি পেতে কতদিন সময় লাগে?" : "How fast is your delivery service?",
            acceptedAnswer: {
              "@type": "Answer",
              text: isBn
                ? "আমরা দ্রুততম ডেলিভারি নিশ্চিত করি। বিভাগীয় শহরের মধ্যে ২৪ থেকে ৪৮ ঘণ্টার মধ্যে ডেলিভারি সম্পন্ন হয়।"
                : "We pride ourselves on elite logistics. For orders within major hubs, expect delivery within 24–48 hours. Real-time tracking is provided for every shipment.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingPage />
    </>
  );
}
