"use client";

import { useState, type ElementType } from "react";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/routing";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { IconButton } from "@/components/ui/icon-button";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import Menu from "@mui/material/Menu";
import { MenuItem } from "@/components/ui/select";
import { Divider } from "@/components/ui/divider";

import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import LogoutIcon from "@mui/icons-material/Logout";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";

import { useSession, signOut } from "@/lib/auth-client";
import { useCart } from "@/hooks/useCart";
import { tokens } from "@/theme/theme";

type DropdownItem = {
  label: string;
  href: string;
  Icon: ElementType;
  accent?: boolean;
  badge?: number;
};

export function NavbarUserDropdown() {
  const t = useTranslations("navbar");
  const router = useRouter();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const { data: sessionData } = useSession();
  const { totalCount } = useCart();
  const user = sessionData?.user as
    | { name?: string; email?: string; image?: string | null; role?: string }
    | undefined;

  const handleNavigate = (href: string) => {
    setAnchorEl(null);
    router.push(href);
  };

  const handleSignOut = async () => {
    setAnchorEl(null);
    await signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/");
          router.refresh();
        },
      },
    });
  };

  if (!user) {
    return (
      <Box
        component={Link}
        href="/auth/sign-in"
        aria-label={t("login")}
        sx={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 0.75,
          height: 36,
          px: { xs: 1.25, sm: 1.65 },
          borderRadius: "999px",
          textDecoration: "none",
          color: tokens.textPrimary,
          bgcolor: "#FFFFFF",
          border: `1px solid ${tokens.borderDefault}`,
          transition: "all 0.2s ease",
          "&:hover": {
            color: tokens.primary,
            borderColor: tokens.primary,
            bgcolor: "rgba(232, 74, 138, 0.04)",
          },
        }}
      >
        <PersonOutlineOutlinedIcon sx={{ fontSize: 18 }} />
        <Box
          component="span"
          sx={{
            fontSize: "0.8125rem",
            fontWeight: 600,
            lineHeight: 1,
          }}
        >
          {t("login")}
        </Box>
      </Box>
    );
  }

  const isAdmin = user.role === "ADMIN";

  const menuItems: DropdownItem[] = [
    ...(isAdmin
      ? [{ label: t("adminDashboard"), href: "/admin", Icon: DashboardOutlinedIcon, accent: true }]
      : []),
    { label: t("cart"), href: "/cart", Icon: ShoppingBagOutlinedIcon, badge: totalCount },
    { label: t("products"), href: "/products", Icon: StorefrontOutlinedIcon },
    { label: t("about"), href: "/about", Icon: SupportAgentOutlinedIcon },
  ];

  return (
    <>
      <Box
        component="button"
        type="button"
        onClick={(e) => setAnchorEl(e.currentTarget)}
        aria-label="User profile"
        sx={{
          height: 36,
          pl: 0.6,
          pr: 1.4,
          borderRadius: "999px",
          bgcolor: "#FFFFFF",
          border: `1px solid ${tokens.borderDefault}`,
          cursor: "pointer",
          display: "inline-flex",
          alignItems: "center",
          gap: 0.75,
          fontFamily: "inherit",
          transition: "all 0.2s ease",
          "&:hover": {
            borderColor: tokens.primary,
            bgcolor: "rgba(232, 74, 138, 0.04)",
          },
        }}
      >
        <Avatar
          src={user.image || undefined}
          alt={user.name || "User"}
          sx={{
            width: 24,
            height: 24,
            bgcolor: tokens.primary,
            color: tokens.textWhite,
            fontSize: 11.5,
            fontWeight: 700,
          }}
        >
          {user.name?.charAt(0).toUpperCase() || "U"}
        </Avatar>
        <Box
          component="span"
          sx={{
            fontSize: "0.8125rem",
            fontWeight: 600,
            lineHeight: 1,
            color: tokens.textPrimary,
            maxWidth: 76,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {user.name?.split(" ")[0] || t("myAccount")}
        </Box>
      </Box>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        disableScrollLock
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{
          paper: { sx: { width: 280 } },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            bgcolor: tokens.bgSubtle,
            border: `1px solid ${tokens.borderSubtle}`,
            borderRadius: `${tokens.radiusMd}px`,
            p: 2,
            mb: 1,
          }}
        >
          <Avatar
            src={user.image || undefined}
            alt={user.name || "User"}
            sx={{
              width: 52,
              height: 52,
              bgcolor: tokens.primary,
              color: tokens.textWhite,
              fontSize: 20,
              fontWeight: 800,
              mb: 1,
              boxShadow: `0 0 0 3px ${tokens.bgPanel}, 0 0 0 5px ${tokens.primaryBorder}`,
            }}
          >
            {user.name?.charAt(0).toUpperCase() || "U"}
          </Avatar>

          <Typography sx={{ fontWeight: 700, fontSize: 15, color: tokens.textPrimary, lineHeight: 1.3 }}>
            {user.name || "Account"}
          </Typography>

          <Typography
            sx={{
              fontSize: 12.5,
              color: tokens.textMuted,
              mb: isAdmin ? 1 : 0,
              wordBreak: "break-all",
            }}
          >
            {user.email}
          </Typography>

          {isAdmin && (
            <Badge variant="default" size="small">
              Administrator
            </Badge>
          )}
        </Box>

        {menuItems.map(({ label, href, Icon, accent, badge }) => (
          <MenuItem
            key={label}
            variant={accent ? "accent" : "default"}
            onClick={() => handleNavigate(href)}
          >
            <Icon />
            <Box sx={{ flex: 1 }}>{label}</Box>
            {badge !== undefined && badge > 0 && (
              <Badge variant="default" size="small">
                {badge}
              </Badge>
            )}
          </MenuItem>
        ))}

        <Divider sx={{ my: 0.75, borderColor: tokens.borderDefault }} />

        <MenuItem variant="danger" onClick={handleSignOut}>
          <LogoutIcon />
          {t("logout")}
        </MenuItem>
      </Menu>
    </>
  );
}

export default NavbarUserDropdown;