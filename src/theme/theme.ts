import { createTheme } from "@mui/material";

export const APP_FONT_FAMILY = "var(--font-app), 'Inter', var(--font-hind-siliguri), 'Hind Siliguri', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

export const tokens = {
  fontFamily: APP_FONT_FAMILY,

  // =========================================================================
  // MATERIAL YOU 3 (M3) TONAL SURFACES & CONTAINERS
  // =========================================================================
  bgCanvas: "#F3E8EE", // Soft blush-tinted neutral canvas so pure white cards pop clearly
  bgSurface: "#FFF9FB",
  bgPanel: "#ffffff", // M3 Surface Container Lowest - crisp, pure clean card face
  bgInput: "#ffffff",
  bgElevated: "#ffffff",
  bgSubtle: "#FCEEF4", // M3 Surface Container Low / Muted blush hover state
  bgSurfaceContainerLowest: "#ffffff",
  bgSurfaceContainerLow: "#FAF2F6",
  bgSurfaceContainer: "#F5EBF0",
  bgSurfaceContainerHigh: "#EFE2E8",
  bgSurfaceContainerHighest: "#E8D9E0",
  bgOverlay: "rgba(31, 21, 33, 0.70)",
  bgBackdrop: "rgba(31, 21, 33, 0.45)",
  bgBlack: "#160E18",

  // Deep warm plum-charcoal surfaces (dark banners, footer)
  bgDark: "#1F1521", // Brand Deep Plum
  bgDarkSurface: "#2A1D2D", // Deep plum surface
  bgDarkElevated: "#36263A", // Elevated plum card
  bgDarkSubtle: "rgba(255, 255, 255, 0.05)",

  // =========================================================================
  // MATERIAL YOU 3 (M3) OUTLINES & BORDERS
  // =========================================================================
  outline: "#7D6B75",
  outlineVariant: "#EADCE3",
  borderDefault: "#EFE2E8", // M3 Outline Variant - subtle, crisp, modern
  borderSubtle: "#F7EEF2",
  borderElevated: "#E0CDD6",
  borderHover: "#B89CA9",
  borderActive: "#E84A8A", // Brand Baby Rose Pink (#E84A8A)
  borderDisabled: "#F7EEF2",
  borderDark: "rgba(255, 255, 255, 0.09)",
  borderDarkSubtle: "rgba(232, 74, 138, 0.25)",

  // Full 1px solid border shorthands
  borderLine: "1px solid #EFE2E8",
  borderLineSubtle: "1px solid #F7EEF2",
  borderLineElevated: "1px solid #E0CDD6",
  borderLinePrimary: "1px solid rgba(232, 74, 138, 0.28)",
  borderLinePrimaryStrong: "1px solid rgba(232, 74, 138, 0.38)",
  borderLineSuccess: "1px solid rgba(16, 185, 129, 0.28)",
  borderLineWarning: "1px solid rgba(245, 158, 11, 0.28)",
  borderLineDanger: "1px solid rgba(239, 68, 68, 0.28)",
  borderLineInfo: "1px solid rgba(14, 165, 233, 0.28)",
  borderLineDark: "1px solid rgba(255, 255, 255, 0.09)",
  borderLineDarkSubtle: "1px solid rgba(232, 74, 138, 0.25)",

  // =========================================================================
  // MATERIAL YOU 3 (M3) PRIMARY & TONAL ROLES
  // =========================================================================
  primary: "#E84A8A", // Brand Baby Rose Pink
  primaryDark: "#BE185D",
  primaryHover: "#D63376",
  primaryContainer: "#FCE7F3", // M3 Primary Container - soft pastel pink pill background
  onPrimaryContainer: "#500724", // M3 On-Primary Container text
  primaryLight: "#FDF2F8",
  primarySubtle: "rgba(232, 74, 138, 0.12)",
  primaryDisabled: "rgba(232, 74, 138, 0.35)",
  primaryBorder: "rgba(232, 74, 138, 0.28)",
  onPrimary: "#ffffff",

  // =========================================================================
  // MATERIAL YOU 3 (M3) SECONDARY & TERTIARY / ACCENT
  // =========================================================================
  secondary: "#6D597A",
  secondaryContainer: "#F3E8FF",
  onSecondaryContainer: "#2E1065",
  accent: "#FFB547", // Brand Accent / Tertiary Warm Honey Amber
  accentHover: "#F5A631",
  accentLight: "#FFFBEB",
  accentSubtle: "rgba(255, 181, 71, 0.16)",
  tertiaryContainer: "#FFE5C2",
  onTertiaryContainer: "#341E00",

  // Badge specific tags
  badgeNew: "#E84A8A",
  badgeNewSubtle: "rgba(232, 74, 138, 0.12)",
  badgeSale: "#FFB547",
  badgeSaleSubtle: "rgba(255, 181, 71, 0.16)",
  badgeGaming: "#8B5CF6",
  badgeGamingSubtle: "rgba(139, 92, 246, 0.12)",

  // =========================================================================
  // MATERIAL YOU 3 (M3) TYPOGRAPHY / ON-SURFACE COLORS
  // =========================================================================
  textPrimary: "#231620", // M3 High-contrast Warm Plum-Black
  textSecondary: "#594352", // M3 Neutral Variant 30
  textMuted: "#6E5867", // M3 Neutral Variant 50 (WCAG AA >= 4.5:1 on light surfaces)
  textDisabled: "#B09CA8",
  textWhite: "#ffffff",
  textDarkMuted: "#C4B2BD",

  // Status Colors
  success: "#10b981",
  successText: "#059669",
  successContainer: "#D1FAE5",
  onSuccessContainer: "#064E3B",
  successSubtle: "rgba(16, 185, 129, 0.12)",
  successBorder: "rgba(16, 185, 129, 0.28)",

  warning: "#f59e0b",
  warningHover: "#d97706",
  warningContainer: "#FEF3C7",
  onWarningContainer: "#78350F",
  warningSubtle: "rgba(245, 158, 11, 0.12)",
  warningBorder: "rgba(245, 158, 11, 0.28)",

  error: "#ef4444",
  errorContainer: "#FEE2E2",
  onErrorContainer: "#7F1D1D",
  errorSubtle: "rgba(239, 68, 68, 0.12)",
  danger: "#ef4444",
  dangerHover: "#dc2626",
  dangerSubtle: "rgba(239, 68, 68, 0.12)",
  dangerBorder: "rgba(239, 68, 68, 0.28)",

  info: "#0ea5e9",
  infoHover: "#0284c7",
  infoContainer: "#E0F2FE",
  onInfoContainer: "#0C4A6E",
  infoSubtle: "rgba(14, 165, 233, 0.12)",
  infoBorder: "rgba(14, 165, 233, 0.28)",

  // =========================================================================
  // MATERIAL YOU 3 (M3) ELEVATION & SHADOWS
  // =========================================================================
  elevation0: "none",
  elevation1: "0 1px 3px 1px rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.07)",
  elevation2: "0 2px 6px 2px rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.07)",
  elevation3: "0 4px 8px 3px rgba(0, 0, 0, 0.06), 0 1px 3px 0 rgba(0, 0, 0, 0.08)",
  elevation4: "0 6px 10px 4px rgba(0, 0, 0, 0.06), 0 2px 3px 0 rgba(0, 0, 0, 0.09)",
  elevation5: "0 8px 12px 6px rgba(0, 0, 0, 0.07), 0 4px 4px 0 rgba(0, 0, 0, 0.10)",

  shadowSm: "0 1px 3px 1px rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.07)",
  shadowMd: "0 2px 6px 2px rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.07)",
  shadowLg: "0 4px 8px 3px rgba(0, 0, 0, 0.06), 0 1px 3px 0 rgba(0, 0, 0, 0.08)",
  shadowElevated: "0 6px 12px 4px rgba(0, 0, 0, 0.06), 0 2px 4px 0 rgba(0, 0, 0, 0.08)",
  shadowPopover: "0 10px 24px -2px rgba(35, 22, 32, 0.10), 0 4px 10px -2px rgba(35, 22, 32, 0.06)",
  shadowCard: "0 12px 36px -4px rgba(0, 0, 0, 0.08), 0 4px 12px rgba(0, 0, 0, 0.03)",
  shadowCardSubtle: "0 2px 8px rgba(15, 23, 42, 0.04)",
  shadowBar: "0 4px 20px -2px rgba(15, 23, 42, 0.06)",
  shadowControl: "0 4px 14px rgba(15, 23, 42, 0.14)",
  shadowHero: "0 18px 48px -12px rgba(35, 22, 32, 0.08), 0 4px 16px -2px rgba(35, 22, 32, 0.03)",
  shadowHeroSearch: "0 6px 22px rgba(17, 24, 23, 0.08)",
  shadowHeroDropdown: "0 14px 40px rgba(17, 24, 23, 0.13), 0 3px 12px rgba(17, 24, 23, 0.04)",
  shadowDrawerRight: "-8px 0 24px rgba(35, 22, 32, 0.07)",
  shadowDrawerLeft: "8px 0 24px rgba(35, 22, 32, 0.07)",
  shadowPrimary: "0 4px 16px rgba(232, 74, 138, 0.28)",
  shadowPrimaryHover: "0 6px 22px rgba(232, 74, 138, 0.38)",
  shadowPrimarySubtle: "0 2px 10px rgba(232, 74, 138, 0.14)",
  shadowPrimarySubtleHover: "0 3px 12px rgba(232, 74, 138, 0.18)",

  // =========================================================================
  // MATERIAL YOU 3 (M3) SHAPE TOKENS (CORNER RADII)
  // =========================================================================
  radiusXs: 4, // M3 Extra Small
  radiusSm: 8, // M3 Small (Tooltips, Inner chips)
  radiusMd: 12, // M3 Medium (Inputs, Small cards)
  radiusLg: 16, // M3 Large (Standard Cards, Menus, Popovers)
  radiusXl: 24, // M3 Extra Large (Feature cards, Drawers)
  radiusXxl: 28, // M3 Dialogs & Sheets
  radiusPill: 9999, // M3 Full / Pill (Buttons, Search bars, Badges)
  radiusFull: 9999,
};

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: tokens.primary,
      light: "#F472B6",
      dark: tokens.primaryHover,
      contrastText: "#ffffff",
    },
    secondary: {
      main: tokens.accent,
      light: "#ffc46b",
      dark: tokens.accentHover,
      contrastText: "#231620",
    },
    background: {
      default: tokens.bgCanvas,
      paper: tokens.bgPanel,
    },
    text: {
      primary: tokens.textPrimary,
      secondary: tokens.textSecondary,
    },
    divider: tokens.borderDefault,
    action: {
      hover: tokens.bgSubtle,
      selected: "rgba(232, 74, 138, 0.10)",
      disabled: tokens.textDisabled,
    },
    success: {
      main: tokens.success,
    },
    warning: {
      main: tokens.warning,
    },
    error: {
      main: tokens.error,
    },
  },
  typography: {
    fontFamily: APP_FONT_FAMILY,
    h1: { fontWeight: 800, letterSpacing: "-0.025em", color: tokens.textPrimary },
    h2: { fontWeight: 700, letterSpacing: "-0.02em", color: tokens.textPrimary },
    h3: { fontWeight: 700, letterSpacing: "-0.02em", color: tokens.textPrimary },
    h4: { fontWeight: 700, letterSpacing: "-0.015em", color: tokens.textPrimary },
    h5: { fontWeight: 700, letterSpacing: "-0.01em", color: tokens.textPrimary },
    h6: { fontWeight: 600, letterSpacing: "-0.01em", color: tokens.textPrimary },
    subtitle1: { fontWeight: 600, letterSpacing: "-0.01em" },
    subtitle2: { fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  shape: {
    borderRadius: tokens.radiusLg,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          fontFamily: APP_FONT_FAMILY,
        },
        body: {
          fontFamily: APP_FONT_FAMILY,
          backgroundColor: tokens.bgCanvas,
          color: tokens.textPrimary,
        },
        "input, button, textarea, select": {
          fontFamily: "inherit",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none !important",
          backgroundColor: tokens.bgPanel,
          color: tokens.textPrimary,
          borderRadius: tokens.radiusLg,
          boxShadow: tokens.elevation1,
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundImage: "none !important",
          backgroundColor: tokens.bgPanel,
          borderRight: `1px solid ${tokens.borderDefault}`,
          borderTopRightRadius: tokens.radiusXl,
          borderBottomRightRadius: tokens.radiusXl,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: "none !important",
          backgroundColor: tokens.bgPanel,
          border: `1px solid ${tokens.borderDefault}`,
          borderRadius: tokens.radiusXl,
          boxShadow: tokens.elevation1,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundImage: "none !important",
          backgroundColor: tokens.bgPanel,
          borderRadius: `${tokens.radiusXxl}px !important`,
          boxShadow: `${tokens.elevation3} !important`,
          border: `1px solid ${tokens.borderDefault}`,
          padding: "8px",
        },
      },
    },
    MuiPopover: {
      styleOverrides: {
        paper: {
          backgroundImage: "none !important",
          backgroundColor: `${tokens.bgElevated} !important`,
          border: `1px solid ${tokens.borderDefault} !important`,
          boxShadow: `${tokens.shadowPopover} !important`,
          borderRadius: `${tokens.radiusLg}px !important`,
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          backgroundColor: `${tokens.bgPanel} !important`,
          backgroundImage: "none !important",
          border: `1px solid ${tokens.borderDefault} !important`,
          boxShadow: `${tokens.shadowPopover} !important`,
          borderRadius: `${tokens.radiusLg}px !important`,
          marginTop: "6px",
        },
        list: {
          padding: "8px",
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: 13.5,
          fontWeight: 500,
          borderRadius: tokens.radiusPill,
          padding: "8px 14px",
          margin: "2px 0",
          gap: "12px",
          color: tokens.textPrimary,
          textDecoration: "none",
          transition: "all 0.15s ease",
          "& svg": {
            fontSize: 19,
            color: tokens.textSecondary,
            flexShrink: 0,
          },
          "&:hover": {
            backgroundColor: tokens.bgSubtle,
          },
          "&.Mui-selected": {
            backgroundColor: `${tokens.primaryContainer} !important`,
            color: `${tokens.onPrimaryContainer} !important`,
            fontWeight: 600,
            "& svg": {
              color: tokens.onPrimaryContainer,
            },
            "&:hover": {
              backgroundColor: `${tokens.primaryContainer} !important`,
            },
          },
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: tokens.radiusPill, // Authentic M3 Navigation item highlight
          margin: "2px 8px",
          padding: "8px 16px",
          transition: "all 0.2s cubic-bezier(0.2, 0, 0, 1)",
          "&:hover": {
            backgroundColor: tokens.bgSubtle,
          },
          "&.Mui-selected": {
            backgroundColor: `${tokens.primaryContainer} !important`,
            color: `${tokens.onPrimaryContainer} !important`,
            fontWeight: 700,
            "& .MuiListItemIcon-root": {
              color: tokens.onPrimaryContainer,
            },
            "&:hover": {
              backgroundColor: `${tokens.primaryContainer} !important`,
            },
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: tokens.radiusPill, // Authentic Material You Pill Button
          textTransform: "none",
          fontWeight: 600,
          boxShadow: "none",
          transition: "all 0.2s cubic-bezier(0.2, 0, 0, 1)",
          "&:hover": {
            boxShadow: tokens.elevation1,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: tokens.radiusPill, // M3 Pill chip
          fontWeight: 500,
          border: `1px solid ${tokens.borderDefault}`,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: tokens.bgInput,
          borderRadius: tokens.radiusMd,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: tokens.borderDefault,
            transition: "border-color 0.15s ease",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: tokens.borderHover,
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: tokens.primary,
            borderWidth: "2px",
          },
        },
      },
    },
  },
});

export const darkTheme = theme;
export default theme;
