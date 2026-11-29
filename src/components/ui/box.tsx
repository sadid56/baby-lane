"use client";

import * as React from "react";
import MuiBox, { type BoxProps as MuiBoxProps } from "@mui/material/Box";
import type { SxProps, Theme } from "@mui/material/styles";
import { tokens } from "@/theme/theme";

export const BOX_VARIANTS = {
  card: {
    bgcolor: tokens.bgPanel,
    borderRadius: `${tokens.radiusLg}px`,
    border: tokens.borderLine,
    boxShadow: tokens.shadowCardSubtle,
  },
  surface: {
    bgcolor: tokens.bgPanel,
    borderRadius: `${tokens.radiusLg}px`,
    border: tokens.borderLine,
  },
  subtle: {
    bgcolor: tokens.bgSubtle,
    borderRadius: `${tokens.radiusMd}px`,
    border: tokens.borderLineSubtle,
  },
  row: {
    display: "flex",
    alignItems: "center",
  },
  rowBetween: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  center: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  stack: {
    display: "flex",
    flexDirection: "column",
  },
  pill: {
    display: "inline-flex",
    alignItems: "center",
    borderRadius: `${tokens.radiusPill}px`,
  },
} as const satisfies Record<string, SxProps<Theme>>;

export type BoxVariant = keyof typeof BOX_VARIANTS;

export type BoxProps<
  D extends React.ElementType = React.ElementType,
  P = object,
> = MuiBoxProps<D, P & { component?: D; variant?: BoxVariant }>;

export function Box<D extends React.ElementType = "div">({
  variant,
  sx,
  ...props
}: BoxProps<D>) {
  if (!variant) {
    return <MuiBox sx={sx} {...(props as MuiBoxProps)} />;
  }

  return (
    <MuiBox
      sx={[
        BOX_VARIANTS[variant],
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
      {...(props as MuiBoxProps)}
    />
  );
}

export default Box;
