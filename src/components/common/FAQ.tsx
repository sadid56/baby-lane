"use client";

import React from "react";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutlineOutlined";
import { Box } from "@/components/ui/box";
import { Typography } from "@/components/ui/typography";
import { IconButton } from "@/components/ui/icon-button";
import { useHorizontalScroll } from "@/hooks/use-horizontal-scroll";
import { tokens } from "@/theme/theme";
import { useTranslations } from "next-intl";

interface FAQProps {
  className?: string;
}

export function FAQ({ className }: FAQProps) {
  const t = useTranslations("home");
  const { scrollRef, canScrollLeft, canScrollRight, scrollByDirection } = useHorizontalScroll<HTMLDivElement>();

  const items = [
    { question: t("faq1Q"), answer: t("faq1A") },
    { question: t("faq2Q"), answer: t("faq2A") },
    { question: t("faq3Q"), answer: t("faq3A") },
    { question: t("faq4Q"), answer: t("faq4A") },
    { question: t("faq5Q"), answer: t("faq5A") },
  ];

  return (
    <Box component="section" sx={{ py: { xs: 6, md: 10 }, position: "relative" }} className={className}>
      <Box sx={{ maxWidth: 1080, mx: "auto", px: { xs: 2, sm: 3 } }}>
        {/* Header */}
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 56,
              height: 56,
              borderRadius: 3,
              bgcolor: tokens.primarySubtle,
              color: tokens.primary,
              mb: 2,
            }}
          >
            <ChatBubbleOutlineIcon sx={{ fontSize: 28 }} />
          </Box>

          <Typography variant="h4" component="h2" sx={{ fontWeight: 800, mb: 1.5, color: tokens.textPrimary }}>
            {t("faqTitlePart1")}{" "}
            <Typography component="span" variant="inherit" sx={{ color: tokens.primaryDark }}>
              {t("faqTitleHighlight")}
            </Typography>
          </Typography>

          <Typography variant="body1" sx={{ color: tokens.textMuted }}>
            {t("faqSubtitle")}
          </Typography>
        </Box>

        {/* Horizontal Scrollable FAQ Strip with Left/Right Arrows */}
        <Box sx={{ position: "relative" }}>
          <Box
            ref={scrollRef}
            sx={{
              display: "flex",
              alignItems: "stretch",
              gap: 2,
              overflowX: "auto",
              scrollSnapType: "x mandatory",
              scrollbarWidth: "none",
              "&::-webkit-scrollbar": { display: "none" },
              py: 1,
              px: 0.5,
            }}
          >
            {items.map((item, index) => (
              <Box
                key={index}
                sx={{
                  flex: { xs: "0 0 85%", sm: "0 0 380px", md: "0 0 420px" },
                  scrollSnapAlign: "start",
                  borderRadius: `${tokens.radiusLg}px`,
                  border: tokens.borderLineSubtle,
                  bgcolor: tokens.bgPanel,
                  p: { xs: 2.25, sm: 2.75 },
                  display: "flex",
                  flexDirection: "column",
                  gap: 1.5,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
                  <Box variant="center"
                    sx={{ width: 32,
                      height: 32,
                      borderRadius: 1.5,
                      flexShrink: 0,
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      bgcolor: tokens.primarySubtle,
                      color: tokens.primaryDark }}
                  >
                    {(index + 1).toString().padStart(2, "0")}
                  </Box>

                  <Typography
                    component="h3"
                    variant="subtitle1"
                    sx={{
                      fontWeight: 700,
                      color: tokens.textPrimary,
                      lineHeight: 1.35,
                    }}
                  >
                    {item.question}
                  </Typography>
                </Box>

                <Typography variant="body2" sx={{ color: tokens.textSecondary, lineHeight: 1.7 }}>
                  {item.answer}
                </Typography>
              </Box>
            ))}
          </Box>

          {canScrollLeft && (
            <IconButton
              onClick={() => scrollByDirection("left")}
              aria-label="Scroll FAQ left"
              size="small"
              sx={{
                position: "absolute",
                top: "50%",
                left: { xs: -10, sm: -18 },
                transform: "translateY(-50%)",
                zIndex: 10,
                bgcolor: tokens.bgPanel,
                border: tokens.borderLine,
                boxShadow: tokens.shadowControl,
                color: tokens.textPrimary,
                width: { xs: 34, sm: 38 },
                height: { xs: 34, sm: 38 },
                borderRadius: "50%",
                "&:hover": {
                  bgcolor: tokens.bgSubtle,
                  borderColor: tokens.borderHover,
                },
              }}
            >
              <ChevronLeftIcon sx={{ fontSize: { xs: 18, sm: 22 } }} />
            </IconButton>
          )}

          {canScrollRight && (
            <IconButton
              onClick={() => scrollByDirection("right")}
              aria-label="Scroll FAQ right"
              size="small"
              sx={{
                position: "absolute",
                top: "50%",
                right: { xs: -10, sm: -18 },
                transform: "translateY(-50%)",
                zIndex: 10,
                bgcolor: tokens.bgPanel,
                border: tokens.borderLine,
                boxShadow: tokens.shadowControl,
                color: tokens.textPrimary,
                width: { xs: 34, sm: 38 },
                height: { xs: 34, sm: 38 },
                borderRadius: "50%",
                "&:hover": {
                  bgcolor: tokens.bgSubtle,
                  borderColor: tokens.borderHover,
                },
              }}
            >
              <ChevronRightIcon sx={{ fontSize: { xs: 18, sm: 22 } }} />
            </IconButton>
          )}
        </Box>
      </Box>
    </Box>
  );
}

export default FAQ;
