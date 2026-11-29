"use client";

import { Link, useRouter } from "@/i18n/routing";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { useLocale, useTranslations } from "next-intl";
import type { MouseEvent, SyntheticEvent } from "react";

import { Box } from "@/components/ui/box";
import { IconButton } from "@/components/ui/icon-button";
import { Typography } from "@/components/ui/typography";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/i18n-utils";
import { getAssetUrl } from "@/lib/storage";
import { tokens } from "@/theme/theme";

export interface ProductCardItem {
  id: string | number;
  badge?: string | null;
  tag?: string | null;
  badgeVariant?: string | null;
  tagVariant?: string | null;
  brand?: string | null;
  title?: string;
  name?: string;
  rating?: string | number;
  reviewCount?: string | number;
  reviewsCount?: number;
  readTime?: string;
  price?: number | string;
  originalPrice?: number | string | null;
  salePrice?: number | string | null;
  image?: string | null;
  thumbnail?: string | null;
  images?: string[];
  slug?: string;
  link?: string;
  category?: { name?: string } | null;
}

const DEFAULT_IMAGE = "/images/default.png";

const DOT_COLORS: Record<string, string> = {
  default: tokens.primary,
  guide: tokens.primary,
  new: tokens.badgeNew,
  review: tokens.badgeNew,
  sale: tokens.badgeSale,
  tips: tokens.badgeSale,
  gaming: tokens.badgeGaming,
};

const cardSx = {
  cursor: "pointer",
  bgcolor: tokens.bgPanel,
  borderRadius: `${tokens.radiusXl}px`,
  border: "none",
  boxShadow: "none",
  p: 1.5,
  minWidth: 0,
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  height: "100%",
  "&:hover .product-thumb": { transform: "scale(1.06)" },
};

const thumbSx = {
  position: "relative",
  width: "100%",
  height: { xs: 155, sm: 185, md: 200 },
  borderRadius: `${tokens.radiusLg}px`,
  bgcolor: "#F8FAFC",
  overflow: "hidden",
};

const imageSx = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
  display: "block",
  transition: "transform 0.4s ease",
};

const badgeSx = {
  position: "absolute",
  top: 10,
  left: 10,
  display: "inline-flex",
  alignItems: "center",
  gap: 0.75,
  bgcolor: "rgba(255, 255, 255, 0.95)",
  backdropFilter: { xs: "none", md: "blur(8px)" },
  border: "1px solid rgba(15, 23, 42, 0.06)",
  borderRadius: "999px",
  px: 1.15,
  py: 0.35,
};

const brandSx = {
  fontSize: 10.5,
  fontWeight: 700,
  color: tokens.textMuted,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  minWidth: 0,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
};

const titleSx = {
  fontSize: { xs: 13.5, sm: 15 },
  fontWeight: 700,
  color: tokens.textPrimary,
  textDecoration: "none",
  lineHeight: 1.35,
  mb: 1.5,
  display: "-webkit-box",
  WebkitLineClamp: 1,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
};

const priceSx = {
  fontSize: { xs: 15.5, sm: 17.5 },
  fontWeight: 800,
  color: tokens.textPrimary,
};

const oldPriceSx = {
  fontSize: 11.5,
  color: tokens.textMuted,
  textDecoration: "line-through",
};

const cartButtonSx = (isInCart: boolean) => ({
  bgcolor: isInCart ? tokens.primaryDark : tokens.primary,
  color: "#ffffff !important",
  width: 36,
  height: 36,
  borderRadius: `${tokens.radiusPill}px`,
  transition: "background-color 0.2s ease, box-shadow 0.2s ease",
  "&:hover": {
    bgcolor: isInCart ? tokens.primary : tokens.primaryHover,
    boxShadow: tokens.shadowPrimary,
    color: "#ffffff !important",
  },
  "& .MuiSvgIcon-root": { color: "#ffffff !important" },
});

function getDiscountLabel(price: number, originalPrice?: number) {
  if (!originalPrice || price <= 0 || originalPrice <= price) return null;
  const pct = Math.round(((originalPrice - price) / originalPrice) * 100);
  return pct > 0 ? `-${pct}%` : `Save ৳${Math.round(originalPrice - price)}`;
}

export function ProductCard({ product }: { product: ProductCardItem }) {
  const t = useTranslations("products");
  const locale = useLocale();
  const { addItem, cart } = useCart();
  const router = useRouter();

  const isInCart = cart.some((item) => String(item.id) === String(product.id));
  const title = product.title || product.name || "Product";
  const brand = product.brand || product.category?.name || product.tag || "BABY CARE";
  const rawImage = product.thumbnail || "";
  const image = (rawImage ? getAssetUrl(rawImage) : null) || DEFAULT_IMAGE;
  const href = product.link || `/products/${product.slug || product.id}`;
  const price = Number(product.salePrice || product.price || 0);
  const originalPrice = product.originalPrice ? Number(product.originalPrice) : undefined;

  const discountLabel = getDiscountLabel(price, originalPrice);
  const rawBadge = product.badge || product.tag;
  const badge = rawBadge === "Sale" && discountLabel ? discountLabel : rawBadge || discountLabel;
  const dotColor =
    DOT_COLORS[product.badgeVariant || product.tagVariant || (!rawBadge && discountLabel ? "sale" : "default")] || tokens.primary;

  const handleCardClick = (e: MouseEvent) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    router.push(href);
  };

  const handleAddToCart = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInCart) return router.push("/cart");
    if (!price) return;

    const onSale = !!originalPrice && originalPrice > price;
    addItem({
      id: String(product.id),
      title,
      price: onSale ? originalPrice! : price,
      discountPrice: onSale ? price : (product.salePrice ?? null),
      images: image ? [image] : product.images || [],
      slug: product.slug || String(product.id),
    });
  };

  return (
    <Box onClick={handleCardClick} onMouseEnter={() => router.prefetch(href)} onTouchStart={() => router.prefetch(href)} sx={cardSx}>
      <Box sx={thumbSx}>
        <Box component={Link} href={href} sx={{ display: "block", width: "100%", height: "100%" }}>
          <Box
            component='img'
            className='product-thumb'
            src={image}
            alt={title}
            loading='lazy'
            decoding='async'
            onError={(e: SyntheticEvent<HTMLImageElement>) => {
              e.currentTarget.src = DEFAULT_IMAGE;
            }}
            sx={imageSx}
          />
        </Box>

        {badge && (
          <Box sx={badgeSx}>
            <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: dotColor }} />
            <Typography sx={{ fontSize: 10.5, fontWeight: 700, color: tokens.textPrimary }}>{badge}</Typography>
          </Box>
        )}
      </Box>

      <Box variant='stack' sx={{ flex: 1, minWidth: 0, px: 0.5, pt: 1.75, pb: 0.25 }}>
        <Box variant='rowBetween' sx={{ gap: 1, minWidth: 0, mb: 0.6 }}>
          <Typography sx={brandSx}>{brand}</Typography>
        </Box>

        <Typography component={Link} href={href} prefetch={false} sx={titleSx}>
          {title}
        </Typography>

        <Box variant='rowBetween' sx={{ mt: "auto", pt: 1.25, borderTop: tokens.borderLineSubtle }}>
          <Box sx={{ display: "flex", alignItems: "baseline", gap: 0.75 }}>
            <Typography sx={priceSx}>{price ? formatPrice(price, locale) : product.readTime || t("viewDetails")}</Typography>
            {originalPrice && <Typography sx={oldPriceSx}>{formatPrice(originalPrice, locale)}</Typography>}
          </Box>

          <IconButton
            disableRipple
            onClick={handleAddToCart}
            sx={cartButtonSx(isInCart)}
            aria-label={isInCart ? t("inCartAlready") : t("addToCart")}
          >
            {isInCart ? <CheckRoundedIcon sx={{ fontSize: 16 }} /> : <ShoppingBagOutlinedIcon sx={{ fontSize: 16 }} />}
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}

export default ProductCard;