"use client";

import { Link } from "@/i18n/routing";
import { Box } from "@/components/ui/box";
import { Typography } from "@/components/ui/typography";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { tokens } from "@/theme/theme";
import { SectionContainer } from "@/components/common/SectionContainer";
import { useTopPicks } from "@/query-client/products";
import { ProductCard, type ProductCardItem } from "./ProductCard";
import { ProductCardSkeleton } from "./ProductCardSkeleton";
import { useTranslations } from "next-intl";

export function TopPicksSection({ products: passedProducts }: { products?: ProductCardItem[] }) {
  const t = useTranslations("home");
  const { data: serverProducts, isLoading } = useTopPicks(4);

  const displayList = passedProducts && passedProducts.length > 0 ? passedProducts : serverProducts ?? [];

  return (
    <SectionContainer
      sx={{
        py: { xs: 3, md: 5 },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "flex-end" },
          gap: { xs: 1, sm: 2 },
          mb: { xs: 2.5, md: 3.5 },
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography
            sx={{
              fontSize: 11,
              fontWeight: 700,
              color: tokens.textMuted,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              mb: 0.5,
            }}
          >
            {t("featuredProductsBadge")}
          </Typography>
          <Typography component="h2" preset="sectionTitle">
            {t("topPicksTitle")}
          </Typography>
        </Box>

        <Box
          component={Link}
          href="/products"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.75,
            fontSize: 13.5,
            fontWeight: 700,
            color: tokens.primary,
            textDecoration: "none",
            whiteSpace: "nowrap",
            flexShrink: 0,
            transition: "color 0.2s ease, transform 0.2s ease",
            "&:hover": {
              color: tokens.primaryDark,
              transform: "translateX(3px)",
            },
          }}
        >
          {t("topPicksViewAll")} <ArrowForwardIcon sx={{ fontSize: 16 }} />
        </Box>
      </Box>

      {/* 4 Cards Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, minmax(0, 1fr))",
            md: "repeat(4, minmax(0, 1fr))",
          },
          gap: { xs: 1.5, sm: 2, md: 2.5 },
        }}
      >
        {isLoading && (!displayList || displayList.length === 0) ? (
          Array.from({ length: 4 }).map((_, idx) => <ProductCardSkeleton key={`top-pick-skeleton-${idx}`} />)
        ) : displayList.length > 0 ? (
          displayList.map((item) => <ProductCard key={item.id} product={item} />)
        ) : (
          <Box
            sx={{
              gridColumn: "1 / -1",
              py: 6,
              textAlign: "center",
              bgcolor: tokens.bgPanel,
              borderRadius: "16px",
              border: `1px dashed ${tokens.borderDefault}`,
            }}
          >
            <Typography sx={{ color: tokens.textMuted, fontSize: 14 }}>
              {t("topPicksEmpty")}
            </Typography>
          </Box>
        )}
      </Box>
    </SectionContainer>
  );
}

export default TopPicksSection;
