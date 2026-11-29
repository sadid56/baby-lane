"use client";

import * as React from "react";
import MuiTypography, { type TypographyProps as MuiTypographyProps } from "@mui/material/Typography";
import type { SxProps, Theme } from "@mui/material/styles";
import { tokens } from "@/theme/theme";

export const TYPOGRAPHY_PRESETS = {
  sectionTitle: {
    fontWeight: 800,
    fontSize: { xs: "1.5rem", sm: "1.85rem", md: "2.1rem" },
    color: tokens.textPrimary,
    letterSpacing: "-0.02em",
  },
  sectionSubtitle: {
    fontSize: 13.5,
    color: tokens.textMuted,
  },
  cardTitle: {
    fontWeight: 700,
    fontSize: { xs: 14, sm: 15 },
    color: tokens.textPrimary,
    lineHeight: 1.35,
  },
  eyebrow: {
    fontSize: 11.5,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    color: tokens.primary,
  },
  muted: {
    fontSize: 13,
    color: tokens.textMuted,
  },
  price: {
    fontWeight: 800,
    color: tokens.primary,
  },
  adminCardTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: tokens.textPrimary,
    lineHeight: 1.3,
  },
  adminCardSubtitle: {
    fontSize: 14,
    color: tokens.textSecondary,
  },
  authTitle: {
    fontSize: { xs: 22, sm: 25 },
    fontWeight: 800,
    letterSpacing: "-0.02em",
    color: tokens.textPrimary,
  },
  authSubtitle: {
    fontSize: 13.5,
    color: tokens.textSecondary,
  },
  footerHeading: {
    fontSize: 13,
    fontWeight: 700,
    color: tokens.textWhite,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: 700,
    letterSpacing: "-0.02em",
    color: tokens.textPrimary,
  },
} as const satisfies Record<string, SxProps<Theme>>;

export type TypographyPreset = keyof typeof TYPOGRAPHY_PRESETS;

export type TypographyProps<
  D extends React.ElementType = React.ElementType,
  P = object,
> = MuiTypographyProps<D, P & { component?: D; preset?: TypographyPreset }>;

export function Typography<D extends React.ElementType = "span">({
  preset,
  sx,
  ...props
}: TypographyProps<D>) {
  if (!preset) {
    return <MuiTypography sx={sx} {...(props as MuiTypographyProps)} />;
  }

  return (
    <MuiTypography
      sx={[
        TYPOGRAPHY_PRESETS[preset],
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
      {...(props as MuiTypographyProps)}
    />
  );
}

export default Typography;
