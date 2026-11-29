import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { product } from "@/db/schema";
import { and, eq } from "drizzle-orm";
import { getSiteUrl } from "@/lib/seo";
import { getAssetUrl } from "@/lib/storage";
import ProductDetailsPage from "./_components/product-details-page-client";
import { toBengaliNumber } from "@/lib/i18n-utils";
import { GetProductBySlugUseCase } from "@/server/use-case/products/get-product-by-slug";
import { ListProductsUseCase } from "@/server/use-case/products/list-products";
import { ListProductReviewsUseCase } from "@/server/use-case/products/list-product-reviews";

type ProductPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

const siteUrl = getSiteUrl();
const SITE_NAME = "Baby Lane";
const STATIC_PRODUCTS_LIMIT = 100;
const SHIPPING_RATE_BDT = 120;
const RETURN_WINDOW_DAYS = 7;
const OG_IMAGE_FALLBACK = `${siteUrl}/images/default.png`;

export const dynamicParams = true;
export const revalidate = 300;

type FoundProduct = NonNullable<Awaited<ReturnType<typeof getCachedProduct>>>;
type ReviewsResult = Awaited<ReturnType<ListProductReviewsUseCase["execute"]>>;
type Review = ReviewsResult[number];

const getCachedProduct = cache(async (slug: string) => new GetProductBySlugUseCase(db).execute(slug));

const effectivePriceOf = (p: { price: unknown; discountPrice?: unknown }): number => Number(p.discountPrice ?? p.price ?? 0);

const productUrlFor = (slug: string, isBn: boolean) => `${siteUrl}${isBn ? "/bn" : ""}/products/${slug}`;

const categoryUrlFor = (slug: string, isBn: boolean) => `${siteUrl}${isBn ? "/bn" : ""}/products?category=${encodeURIComponent(slug)}`;

const escapeJsonLd = (data: unknown): string => JSON.stringify(data).replace(/</g, "\\u003c");

export async function generateStaticParams() {
  try {
    const activeProducts = await db.query.product.findMany({
      where: and(eq(product.status, "ACTIVE"), eq(product.isDeleted, false)),
      columns: { slug: true },
      orderBy: (p, { desc }) => [desc(p.isFeatured), desc(p.soldCount), desc(p.createdAt)],
      limit: STATIC_PRODUCTS_LIMIT,
    });
    return activeProducts.flatMap((p) => [
      { locale: "en", slug: p.slug },
      { locale: "bn", slug: p.slug },
    ]);
  } catch (err) {
    console.error("[generateStaticParams] Failed to load product slugs:", err);
    return [];
  }
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const isBn = locale === "bn";

  const foundProduct = await getCachedProduct(slug);

  if (!foundProduct) {
    return {
      title: isBn ? "পণ্য পাওয়া যায়নি | Baby Lane" : "Product Not Found | Baby Lane",
      description: isBn
        ? "অনুরোধ করা পণ্যটি উপলব্ধ নয়। Baby Lane-এ আমাদের সাম্প্রতিক বেবি প্রোডাক্ট, নবজাতকের সামগ্রী এবং অফারগুলো দেখুন।"
        : "The requested product is not available. Discover our latest baby products, newborn essentials and hot deals at Baby Lane.",
      robots: { index: false, follow: false },
    };
  }

  const effectivePrice = effectivePriceOf(foundProduct);
  const priceString = effectivePrice.toLocaleString("en-US");
  const formattedPrice = isBn ? toBengaliNumber(priceString) : priceString;

  const pageTitle = isBn ? `${foundProduct.title} - সেরা মূল্যে BD | Baby Lane` : `${foundProduct.title} - Best Price in BD | Baby Lane`;

  const pageDescription = isBn
    ? `বাংলাদেশে আসল ${foundProduct.title} কিনুন মাত্র ৳${formattedPrice} টাকায়। ১০০% অরিজিনাল কোয়ালিটি ও দ্রুত ক্যাশ অন ডেলিভারি Baby Lane থেকে।`
    : `Buy authentic ${foundProduct.title} in Bangladesh at ৳${formattedPrice}. 100% genuine quality, fast delivery & cash on delivery from Baby Lane.`;

  const canonicalUrl = productUrlFor(foundProduct.slug, isBn);
  const ogImage = foundProduct.images?.[0] ? getAssetUrl(foundProduct.images[0]) : OG_IMAGE_FALLBACK;

  const keywords = [
    foundProduct.title,
    `${foundProduct.title} price in BD`,
    `${foundProduct.title} Bangladesh`,
    foundProduct.category?.name,
    "authentic baby products Bangladesh",
    "buy online BD",
    SITE_NAME,
  ].filter(Boolean) as string[];

  return {
    title: pageTitle,
    description: pageDescription,
    keywords,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${siteUrl}/products/${foundProduct.slug}`,
        bn: `${siteUrl}/bn/products/${foundProduct.slug}`,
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
      title: pageTitle,
      description: pageDescription,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: isBn ? "bn_BD" : "en_US",
      type: "website",
      images: [
        {
          url: ogImage,
          width: 800,
          height: 800,
          alt: `${foundProduct.title} - Baby Lane`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [ogImage],
    },
  };
}

function buildJsonLd(foundProduct: FoundProduct, topReviews: Review[], isBn: boolean) {
  const effectivePrice = effectivePriceOf(foundProduct);
  const productUrl = productUrlFor(foundProduct.slug, isBn);
  const numericRating = Number(foundProduct.rating);
  const reviewCount = Number(foundProduct.reviewsCount) || topReviews.length;

  const nextYear = new Date();
  nextYear.setFullYear(nextYear.getFullYear() + 1);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${productUrl}#product`,
        name: foundProduct.title,
        description:
          foundProduct.markdown_description || `Buy ${foundProduct.title} online in Bangladesh with trusted quality from Baby Lane.`,
        image: foundProduct.images && foundProduct.images.length > 0 ? foundProduct.images.map(getAssetUrl) : [OG_IMAGE_FALLBACK],
        sku: foundProduct.id,
        mpn: foundProduct.id,
        brand: { "@type": "Brand", name: SITE_NAME },
        category: foundProduct.category?.name || "Baby Products",
        offers: {
          "@type": "Offer",
          url: productUrl,
          priceCurrency: "BDT",
          price: effectivePrice,
          priceValidUntil: nextYear.toISOString().split("T")[0],
          availability: foundProduct.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
          itemCondition: "https://schema.org/NewCondition",
          seller: { "@type": "Organization", name: SITE_NAME, url: siteUrl },
          hasMerchantReturnPolicy: {
            "@type": "MerchantReturnPolicy",
            applicableCountry: "BD",
            returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
            merchantReturnDays: RETURN_WINDOW_DAYS,
            returnMethod: "https://schema.org/ReturnByMail",
            returnFees: "https://schema.org/FreeReturn",
          },
          shippingDetails: {
            "@type": "OfferShippingDetails",
            shippingRate: {
              "@type": "MonetaryAmount",
              value: SHIPPING_RATE_BDT,
              currency: "BDT",
            },
            shippingDestination: {
              "@type": "DefinedRegion",
              addressCountry: "BD",
            },
          },
        },
        ...(topReviews.length > 0 &&
          numericRating > 0 && {
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: numericRating,
              reviewCount,
              bestRating: 5,
              worstRating: 1,
            },
          }),
        ...(topReviews.length > 0 && {
          review: topReviews.map((r) => ({
            "@type": "Review",
            author: { "@type": "Person", name: r.customerName },
            datePublished: new Date(r.createdAt).toISOString().split("T")[0],
            reviewBody: r.review,
            reviewRating: {
              "@type": "Rating",
              ratingValue: r.rating,
              bestRating: 5,
              worstRating: 1,
            },
          })),
        }),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${productUrl}#breadcrumb`,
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
            item: isBn ? `${siteUrl}/bn/products` : `${siteUrl}/products`,
          },
          ...(foundProduct.category
            ? [
                {
                  "@type": "ListItem",
                  position: 3,
                  name: foundProduct.category.name,
                  item: categoryUrlFor(foundProduct.category.slug, isBn),
                },
                {
                  "@type": "ListItem",
                  position: 4,
                  name: foundProduct.title,
                  item: productUrl,
                },
              ]
            : [
                {
                  "@type": "ListItem",
                  position: 3,
                  name: foundProduct.title,
                  item: productUrl,
                },
              ]),
        ],
      },
      {
        "@type": "ItemPage",
        "@id": `${productUrl}#webpage`,
        url: productUrl,
        name: `${foundProduct.title} - Best Price in BD | Baby Lane`,
        isPartOf: {
          "@type": "WebSite",
          "@id": `${siteUrl}/#website`,
          url: `${siteUrl}/`,
          name: SITE_NAME,
        },
        mainEntity: { "@id": `${productUrl}#product` },
        inLanguage: isBn ? "bn-BD" : "en-US",
      },
    ],
  };
}

export default async function ProductDetails({ params }: ProductPageProps) {
  const { locale, slug } = await params;
  const isBn = locale === "bn";

  const foundProduct = await getCachedProduct(slug);
  if (!foundProduct) notFound();

  const [initialRelated, reviews] = await Promise.all([
    foundProduct.category?.slug
      ? new ListProductsUseCase(db).execute({
          category: foundProduct.category.slug,
          limit: 5,
        })
      : Promise.resolve(undefined),
    new ListProductReviewsUseCase(db).execute(foundProduct.id, 5),
  ]);
  const topReviews = reviews.slice(0, 5);

  const jsonLd = buildJsonLd(foundProduct, topReviews, isBn);

  return (
    <>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: escapeJsonLd(jsonLd) }} />
      <ProductDetailsPage key={slug} slug={slug} initialProduct={foundProduct} initialRelated={initialRelated} />
    </>
  );
}