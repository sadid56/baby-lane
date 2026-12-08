"use client";

import { useEffect, useState } from "react";
import { Box } from "@/components/ui/box";
import { Typography } from "@/components/ui/typography";
import { Skeleton } from "@/components/ui/skeleton";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import FormatQuoteRoundedIcon from "@mui/icons-material/FormatQuoteRounded";

import { tokens } from "@/theme/theme";
import { IconButton } from "@/components/ui/icon-button";
import { Avatar } from "@/components/ui/avatar";
import { SectionContainer } from "@/components/common/SectionContainer";
import { useTestimonials } from "@/query-client/testimonials";
import { useHorizontalScroll } from "@/hooks/use-horizontal-scroll";
import { getAssetUrl } from "@/lib/storage";
import { useTranslations } from "next-intl";

function TestimonialSkeleton() {
  return (
    <Box
      sx={{
        bgcolor: tokens.bgPanel,
        borderRadius: "20px",
        border: "none",
        boxShadow: "none",
        p: { xs: 2.5, sm: 3 },
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        minHeight: 220,
      }}
    >
      <Box variant="row" sx={{ gap: 0.75, mb: 2 }}>
        <Skeleton animation="wave" width={100} height={20} />
      </Box>
      <Box sx={{ flex: 1, mb: 2.5 }}>
        <Skeleton animation="wave" width="100%" height={16} sx={{ mb: 0.75 }} />
        <Skeleton animation="wave" width="90%" height={16} sx={{ mb: 0.75 }} />
        <Skeleton animation="wave" width="70%" height={16} />
      </Box>
      <Box variant="row" sx={{ gap: 1.5, pt: 2, borderTop: tokens.borderLineSubtle }}>
        <Skeleton animation="wave" variant="circular" width={44} height={44} />
        <Box sx={{ flex: 1 }}>
          <Skeleton animation="wave" width="50%" height={16} sx={{ mb: 0.5 }} />
          <Skeleton animation="wave" width="35%" height={12} />
        </Box>
      </Box>
    </Box>
  );
}

export function TestimonialsSection() {
  const t = useTranslations("home");
  const { data: reviews, isLoading } = useTestimonials(8);
  const [isPaused, setIsPaused] = useState(false);

  const reviewList = reviews ?? [];
  const total = reviewList.length;

  const { scrollRef, canScrollLeft, canScrollRight, scrollByDirection } = useHorizontalScroll<HTMLDivElement>({
    scrollFactor: 0.34,
    minScrollAmount: 260,
  });

  const handlePrev = () => {
    const el = scrollRef.current;
    if (!el || total <= 1) return;
    if (!canScrollLeft) {
      el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
      return;
    }
    scrollByDirection("left");
  };

  const handleNext = () => {
    const el = scrollRef.current;
    if (!el || total <= 1) return;
    if (!canScrollRight) {
      el.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    scrollByDirection("right");
  };

  useEffect(() => {
    if (isPaused || total <= 1) return;

    const timer = setInterval(() => {
      const el = scrollRef.current;
      if (!el) return;
      const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 8;
      if (atEnd) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        scrollByDirection("right");
      }
    }, 3800);

    return () => clearInterval(timer);
  }, [isPaused, total, scrollRef, scrollByDirection]);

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
          justifyContent: "space-between",
          alignItems: "flex-end",
          mb: { xs: 2.5, md: 3.5 },
        }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: 11,
              fontWeight: 700,
              color: tokens.primaryDark,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              mb: 0.5,
            }}
          >
            {t("testimonialsBadge")}
          </Typography>
          <Typography component="h2" preset="sectionTitle">
            {t("testimonialsTitle")}
          </Typography>
        </Box>

        {/* Carousel buttons */}
        {total > 1 && (
          <Box
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            sx={{ display: "flex", gap: 1 }}
          >
            <IconButton
              onClick={handlePrev}
              size="small"
              sx={{
                bgcolor: tokens.bgPanel,
                border: tokens.borderLine,
                color: tokens.textPrimary,
                p: 0.75,
                transition: "all 0.15s ease",
                "&:hover": {
                  bgcolor: tokens.bgSubtle,
                  borderColor: tokens.borderHover,
                },
              }}
              aria-label={t("prevReviews")}
            >
              <ChevronLeftIcon sx={{ fontSize: 18 }} />
            </IconButton>
            <IconButton
              onClick={handleNext}
              size="small"
              sx={{
                bgcolor: tokens.bgPanel,
                border: tokens.borderLine,
                color: tokens.textPrimary,
                p: 0.75,
                transition: "all 0.15s ease",
                "&:hover": {
                  bgcolor: tokens.bgSubtle,
                  borderColor: tokens.borderHover,
                },
              }}
              aria-label={t("nextReviews")}
            >
              <ChevronRightIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Box>
        )}
      </Box>

      {/* Smooth Horizontal Auto-Scroll Review Carousel */}
      <Box
        ref={scrollRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        sx={{
          display: "flex",
          alignItems: "stretch",
          gap: { xs: 2, sm: 2.5 },
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          scrollBehavior: "smooth",
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },
          pb: 0.5,
        }}
      >
        {isLoading && total === 0 ? (
          Array.from({ length: 3 }).map((_, idx) => (
            <Box
              key={`test-skel-${idx}`}
              sx={{
                flex: { xs: "0 0 100%", sm: "0 0 calc((100% - 20px) / 2)", md: "0 0 calc((100% - 40px) / 3)" },
                scrollSnapAlign: "start",
              }}
            >
              <TestimonialSkeleton />
            </Box>
          ))
        ) : reviewList.length > 0 ? (
          reviewList.map((review) => (
            <Box
              key={review.id}
              sx={{
                flex: { xs: "0 0 100%", sm: "0 0 calc((100% - 20px) / 2)", md: "0 0 calc((100% - 40px) / 3)" },
                scrollSnapAlign: "start",
                bgcolor: tokens.bgPanel,
                borderRadius: "20px",
                border: "none",
                boxShadow: "none",
                p: { xs: 2.5, sm: 3 },
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                position: "relative",
                overflow: "hidden",
                cursor: "default",
              }}
            >
              {/* Subtle decorative quote watermark */}
              <FormatQuoteRoundedIcon
                sx={{
                  position: "absolute",
                  right: 18,
                  top: 48,
                  fontSize: 60,
                  color: tokens.borderDefault,
                  opacity: 0.28,
                  pointerEvents: "none",
                }}
              />

              {/* Top Row: Stars rating */}
              <Box variant="row"
                sx={{ gap: 0.75,
                  mb: 2,
                  position: "relative",
                  zIndex: 1 }}
              >
                <Box sx={{ display: "flex", gap: 0.25 }}>
                  {Array.from({ length: Math.min(Math.max(review.rating, 1), 5) }).map((_, idx) => (
                    <StarRoundedIcon
                      key={idx}
                      sx={{
                        color: "#f59e0b",
                        fontSize: 18,
                      }}
                    />
                  ))}
                </Box>
                <Typography
                  sx={{
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: tokens.textPrimary,
                    ml: 0.25,
                  }}
                >
                  {Number(review.rating).toFixed(1)}
                </Typography>
              </Box>

              {/* Comment */}
              <Box sx={{ flex: 1, mb: 2.5, position: "relative", zIndex: 1 }}>
                <Typography
                  sx={{
                    fontSize: 13.5,
                    lineHeight: 1.65,
                    color: tokens.textSecondary,
                    fontWeight: 450,
                  }}
                >
                  &ldquo;{review.comment}&rdquo;
                </Typography>
              </Box>

              {/* Bottom Row: Customer Info & Location */}
              <Box variant="row"
                sx={{ gap: 1.5,
                  pt: 2,
                  borderTop: tokens.borderLineSubtle,
                  position: "relative",
                  zIndex: 1 }}
              >
                <Avatar
                  src={getAssetUrl(review.avatar) || "/images/default.png"}
                  alt={review.name}
                  sx={{
                    width: 44,
                    height: 44,
                    boxShadow: `0 0 0 2px #ffffff, 0 0 0 3px ${tokens.borderDefault}`,
                  }}
                />
                <Box sx={{ minWidth: 0, flex: 1 }}>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: 14,
                      color: tokens.textPrimary,
                      lineHeight: 1.25,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {review.name}
                  </Typography>
                  <Box variant="row" sx={{ gap: 0.75, mt: 0.35 }}>
                    <Typography
                      sx={{
                        fontSize: 12,
                        color: tokens.textMuted,
                        fontWeight: 500,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {review.product || review.location}
                    </Typography>
                    <Box
                      sx={{
                        width: 3,
                        height: 3,
                        borderRadius: "50%",
                        bgcolor: tokens.borderElevated,
                        flexShrink: 0,
                      }}
                    />
                    <Typography
                      sx={{
                        fontSize: 11.5,
                        color: tokens.textMuted,
                        fontWeight: 500,
                        flexShrink: 0,
                      }}
                    >
                      {review.date}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          ))
        ) : (
          <Box
            sx={{
              width: "100%",
              py: 6,
              textAlign: "center",
              bgcolor: tokens.bgPanel,
              borderRadius: `${tokens.radiusLg}px`,
              border: `1px dashed ${tokens.borderDefault}`,
            }}
          >
            <Typography sx={{ color: tokens.textMuted, fontSize: 14 }}>
              No customer reviews available yet.
            </Typography>
          </Box>
        )}
      </Box>
    </SectionContainer>
  );
}

export default TestimonialsSection;
