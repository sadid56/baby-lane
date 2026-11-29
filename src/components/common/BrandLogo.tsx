"use client";

import NextLink from "next/link";
import { tokens } from "@/theme/theme";
import { Box } from "@/components/ui/box";
import { Typography } from "@/components/ui/typography";

export interface BrandLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  href?: string;
  showText?: boolean;
}

export function BrandLogo({
  variant = "dark",
  size = "md",
  href = "/",
  showText = true,
}: BrandLogoProps) {
  const iconHeight =
    size === "sm" ? 28 : size === "lg" ? 44 : { xs: 30, md: 36 };
  const fontSize =
    size === "sm" ? 16 : size === "lg" ? 21 : { xs: 17, md: 18.5 };
  // optical alignment with the text baseline and cap-height.
  const opticalShift =
    size === "sm" ? -1 : size === "lg" ? -2 : { xs: -1, md: -1.5 };
  const textColor = variant === "dark" ? tokens.textWhite : tokens.textPrimary;


  const content = (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: { xs: 1, md: 1.25 },
        textDecoration: "none",
        flexShrink: 0,
        userSelect: "none",
      }}
    >
      {/* Signature Baby Lane Monogram */}
      <Box
        component='img'
        src={"/brand-logo.png"}
        alt='Baby Lane'
        sx={{
          height: iconHeight,
          width: "auto",
          flexShrink: 0,
          display: "block",
          objectFit: "contain",
          transform:
            typeof opticalShift === "object"
              ? {
                  xs: `translateY(${opticalShift.xs}px)`,
                  md: `translateY(${opticalShift.md}px)`,
                }
              : `translateY(${opticalShift}px)`,
          filter: variant === "dark" ? "drop-shadow(0 2px 8px rgba(232, 74, 138, 0.3))" : "none",
        }}
      />

      {showText && (
        <Typography
          component='span'
          sx={{
            fontWeight: 800,
            fontSize,
            color: textColor,
            letterSpacing: "-0.025em",
            lineHeight: 1,
            display: "inline-flex",
            alignItems: "center",
            gap: 0.6,
          }}
        >
          Baby{" "}
          <Box component='span' sx={{ color: tokens.primary }}>
            Lane
          </Box>
        </Typography>
      )}
    </Box>
  );

  if (href) {
    return (
      <Box
        component={NextLink}
        href={href}
        sx={{ textDecoration: "none", display: "inline-flex" }}
      >
        {content}
      </Box>
    );
  }

  return content;
}

export default BrandLogo;
