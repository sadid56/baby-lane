import {
  Chip as MuiChip,
  Badge as MuiCountBadge,
  type ChipProps as MuiChipProps,
  type BadgeProps as MuiCountBadgeProps,
  type SxProps,
  type Theme,
} from "@mui/material";
import { tokens } from "@/theme/theme";

export type BadgeVariant =
  | "default"
  | "secondary"
  | "destructive"
  | "danger"
  | "outline"
  | "outlined"
  | "filled"
  | "success"
  | "warning"
  | "info"
  | "new"
  | "sale"
  | "gaming"
  | "accent"
  | "guide"
  | "review"
  | "tips";

export interface BadgeProps extends Omit<MuiChipProps, "variant" | "color" | "children"> {
  children?: React.ReactNode;
  variant?: BadgeVariant;
  color?: "default" | "primary" | "secondary" | "error" | "info" | "success" | "warning";
  sx?: SxProps<Theme>;
}

export type ChipProps = BadgeProps;
export type CountBadgeProps = MuiCountBadgeProps;

export function CountBadge({ sx, ...props }: CountBadgeProps) {
  return (
    <MuiCountBadge
      sx={[
        {
          "& .MuiBadge-badge": {
            bgcolor: tokens.primary,
            color: tokens.textWhite,
            fontWeight: 700,
          },
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
      {...props}
    />
  );
}

export function Badge({ variant = "default", color, sx, label, children, size = "small", ...props }: BadgeProps) {
  const resolvedVariant: BadgeVariant =
    color === "success"
      ? "success"
      : color === "error"
        ? "danger"
        : color === "warning"
          ? "warning"
          : color === "info"
            ? "info"
            : color === "secondary"
              ? "secondary"
              : variant === "outlined"
                ? "outline"
                : variant;

  const getStyles = () => {
    switch (resolvedVariant) {
      case "new":
      case "info":
      case "review":
        return {
          bgcolor: tokens.infoSubtle,
          color: tokens.info,
          border: tokens.borderLineInfo,
        };
      case "sale":
        return {
          bgcolor: tokens.badgeSaleSubtle,
          color: tokens.badgeSale,
          border: tokens.borderLineWarning,
        };
      case "gaming":
        return {
          bgcolor: tokens.badgeGamingSubtle,
          color: tokens.badgeGaming,
          border: `1px solid ${tokens.badgeGamingSubtle}`,
        };
      case "guide":
      case "accent":
      case "tips":
        return {
          bgcolor: tokens.accentSubtle,
          color: tokens.primaryHover,
          border: tokens.borderLinePrimary,
        };
      case "secondary":
        return {
          bgcolor: tokens.bgSubtle,
          color: tokens.textSecondary,
          border: tokens.borderLine,
        };
      case "destructive":
      case "danger":
        return {
          bgcolor: tokens.dangerSubtle,
          color: tokens.danger,
          border: tokens.borderLineDanger,
        };
      case "success":
        return {
          bgcolor: tokens.successSubtle,
          color: tokens.successText,
          border: tokens.borderLineSuccess,
        };
      case "warning":
        return {
          bgcolor: tokens.warningSubtle,
          color: tokens.warning,
          border: tokens.borderLineWarning,
        };
      case "outline":
        return {
          bgcolor: "transparent",
          color: tokens.textPrimary,
          border: tokens.borderLineElevated,
        };
      case "default":
      case "filled":
      default:
        return {
          bgcolor: tokens.primarySubtle,
          color: tokens.primary,
          border: tokens.borderLinePrimary,
        };
    }
  };

  const isSmall = size === "small";

  return (
    <MuiChip
      size={size}
      label={label ?? children}
      sx={[
        {
          fontWeight: 600,
          fontSize: isSmall ? "0.75rem" : "0.82rem",
          height: isSmall ? 24 : 32,
          borderRadius: `${tokens.radiusPill}px`,
          transition: "all 0.15s cubic-bezier(0.2, 0, 0, 1)",
          ...getStyles(),
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
      {...props}
    />
  );
}

export const Chip = Badge;
export const badgeVariants = () => "";
export default Badge;
