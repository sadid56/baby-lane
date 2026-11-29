"use client";

import * as React from "react";
import MuiDrawer, { type DrawerProps as MuiDrawerProps } from "@mui/material/Drawer";
import { Box, type BoxProps } from "@/components/ui/box";
import { Typography, type TypographyProps } from "@/components/ui/typography";
import { tokens } from "@/theme/theme";

export interface DrawerProps extends MuiDrawerProps {
  direction?: "bottom" | "top" | "left" | "right";
}

export function Drawer({
  anchor,
  direction = "bottom",
  slotProps,
  sx,
  children,
  ...props
}: DrawerProps) {
  const chosenAnchor = anchor || direction;
  const paperProps = (slotProps?.paper as Record<string, unknown>) ?? {};

  return (
    <MuiDrawer
      anchor={chosenAnchor}
      slotProps={{
        ...slotProps,
        paper: {
          ...paperProps,
          sx: [
            {
              bgcolor: tokens.bgPanel,
              color: tokens.textPrimary,
              backgroundImage: "none",
              boxShadow: tokens.elevation3,
              ...(chosenAnchor === "bottom"
                ? {
                    borderTopLeftRadius: `${tokens.radiusXxl}px`,
                    borderTopRightRadius: `${tokens.radiusXxl}px`,
                    borderBottomLeftRadius: 0,
                    borderBottomRightRadius: 0,
                    borderTop: tokens.borderLine,
                    maxHeight: "85vh",
                  }
                : chosenAnchor === "top"
                ? {
                    borderTopLeftRadius: 0,
                    borderTopRightRadius: 0,
                    borderBottomLeftRadius: `${tokens.radiusXxl}px`,
                    borderBottomRightRadius: `${tokens.radiusXxl}px`,
                    borderBottom: tokens.borderLine,
                  }
                : chosenAnchor === "left"
                ? {
                    borderTopLeftRadius: 0,
                    borderBottomLeftRadius: 0,
                    borderTopRightRadius: `${tokens.radiusXl}px`,
                    borderBottomRightRadius: `${tokens.radiusXl}px`,
                    borderRight: tokens.borderLine,
                  }
                : {
                    borderTopLeftRadius: `${tokens.radiusXl}px`,
                    borderBottomLeftRadius: `${tokens.radiusXl}px`,
                    borderTopRightRadius: 0,
                    borderBottomRightRadius: 0,
                    borderLeft: tokens.borderLine,
                  }),
            },
            ...(Array.isArray(paperProps.sx) ? paperProps.sx : paperProps.sx ? [paperProps.sx] : []),
          ],
        },
      }}
      sx={sx}
      {...props}
    >
      {children}
    </MuiDrawer>
  );
}

export function DrawerHeader({ sx, ...props }: BoxProps) {
  return (
    <Box
      sx={[
        {
          p: 2,
          pb: 1,
          display: "flex",
          flexDirection: "column",
          gap: 0.5,
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
      {...props}
    />
  );
}

export function DrawerFooter({ sx, ...props }: BoxProps) {
  return (
    <Box
      sx={[
        {
          p: 2,
          pt: 1,
          display: "flex",
          justifyContent: "flex-end",
          gap: 1,
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
      {...props}
    />
  );
}

export function DrawerTitle({ sx, ...props }: TypographyProps) {
  return (
    <Typography
      variant='h6'
      sx={[
        {
          fontWeight: 700,
          color: tokens.textPrimary,
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
      {...props}
    />
  );
}

export function DrawerDescription({ sx, ...props }: TypographyProps) {
  return (
    <Typography
      variant='body2'
      sx={[
        {
          color: tokens.textSecondary,
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
      {...props}
    />
  );
}

export default Drawer;
