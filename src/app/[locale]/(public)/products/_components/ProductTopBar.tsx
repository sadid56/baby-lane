"use client";

import { type ChangeEvent } from "react";
import { Box } from "@/components/ui/box";
import { Typography } from "@/components/ui/typography";
import FilterListRoundedIcon from "@mui/icons-material/FilterListRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { useLocale, useTranslations } from "next-intl";

import { tokens } from "@/theme/theme";
import { Button } from "@/components/ui/button";
import { Pagination } from "@/components/ui/pagination";
import { toBengaliNumber } from "@/lib/i18n-utils";

export interface ProductTopBarProps {
  totalProducts: number;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  limit: number;
  onOpenMobileFilters: () => void;
  activeFilterCount: number;
  searchValue?: string;
  onSearchChange?: (val: string) => void;
}

const fmt = (n: number, locale: string) => (locale === "bn" ? toBengaliNumber(n) : n.toLocaleString(locale));

const containerSx = {
  bgcolor: "#FFFFFF",
  borderRadius: "16px",
  border: "none",
  boxShadow: "none",
  px: { xs: 1.5, sm: 2.5 },
  py: 1.5,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: { xs: 1.25, sm: 2 },
  mb: { xs: 2, sm: 3 },
};

const mobileFilterSlotSx = {
  display: { xs: "flex", md: "none" },
  alignItems: "center",
  flexShrink: 0,
  order: { xs: 2, md: 1 },
};

const mobileFilterBtnSx = {
  whiteSpace: "nowrap",
  px: { xs: 1.5, sm: 1.75 },
  py: 0.65,
  minHeight: { xs: 42, md: 36 },
  fontSize: "0.8125rem",
};

const searchWrapperSx = {
  display: "flex",
  alignItems: "center",
  height: 42,
  bgcolor: "#F8FAFC",
  borderRadius: "999px",
  px: { xs: 1.5, sm: 2 },
  flex: 1,
  minWidth: 0,
  maxWidth: { md: 420, lg: 480 },
  order: { xs: 1, md: 2 },
  border: tokens.borderLine,
  transition: "border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease",
  "&:hover": { borderColor: "#CBD5E1" },
  "&:focus-within": {
    bgcolor: "#FFFFFF",
    borderColor: tokens.primary,
    boxShadow: `0 0 0 3px ${tokens.primary}1F`,
  },
  "&:focus-within .catalog-search-icon": { color: tokens.primary },
};

const searchIconSx = {
  fontSize: 20,
  color: tokens.textMuted,
  mr: 1.15,
  flexShrink: 0,
  transition: "color 0.2s ease",
};

const searchInputSx = {
  border: "none",
  outline: "none",
  bgcolor: "transparent",
  width: "100%",
  fontSize: "0.875rem",
  color: tokens.textPrimary,
  fontWeight: 500,
  fontFamily: "inherit",
  p: 0,
  "&::placeholder": { color: tokens.textSecondary, opacity: 0.75 },
  "&:disabled": { cursor: "not-allowed" },
};

const clearBtnSx = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  border: "none",
  bgcolor: "transparent",
  cursor: "pointer",
  p: 0.25,
  ml: 0.5,
  color: tokens.textSecondary,
  borderRadius: "50%",
  "&:hover": { color: tokens.textPrimary, bgcolor: "rgba(0,0,0,0.05)" },
};

const statsSx = {
  display: { xs: "none", sm: "flex" },
  alignItems: "center",
  gap: 2,
  width: { sm: "100%", md: "auto" },
  justifyContent: { sm: "center", md: "flex-end" },
  ml: { sm: 0, md: "auto" },
  flexWrap: "wrap",
  order: 3,
};

const countTextSx = {
  fontSize: { xs: "0.75rem", sm: "0.875rem" },
  color: tokens.textSecondary,
};

export function ProductTopBar({
  totalProducts,
  currentPage,
  totalPages,
  onPageChange,
  limit,
  onOpenMobileFilters,
  activeFilterCount,
  searchValue = "",
  onSearchChange,
}: ProductTopBarProps) {
  const t = useTranslations("products");
  const locale = useLocale();

  const safeTotal = Math.max(totalProducts, 0);
  const safeLimit = Math.max(limit, 1);
  const effectiveTotalPages = Math.max(totalPages, 1);
  const safePage = Math.min(Math.max(currentPage, 1), effectiveTotalPages);

  const startItem = safeTotal === 0 ? 0 : (safePage - 1) * safeLimit + 1;
  const endItem = Math.min(safePage * safeLimit, safeTotal);

  const countSuffix = activeFilterCount > 0 ? ` (${fmt(activeFilterCount, locale)})` : "";
  const shortFiltersLabel = `${t("filters")}${countSuffix}`;
  const longFiltersLabel = `${t("filterProducts")}${countSuffix}`;

  return (
    <Box sx={containerSx}>
      <Box sx={mobileFilterSlotSx}>
        <Button
          variant='outline'
          size='sm'
          onClick={onOpenMobileFilters}
          startIcon={<FilterListRoundedIcon sx={{ fontSize: 17 }} />}
          sx={mobileFilterBtnSx}
        >
          <Box component='span' sx={{ display: { xs: "inline", sm: "none" } }}>
            {shortFiltersLabel}
          </Box>
          <Box component='span' sx={{ display: { xs: "none", sm: "inline" } }}>
            {longFiltersLabel}
          </Box>
        </Button>
      </Box>

      <Box sx={searchWrapperSx}>
        <SearchRoundedIcon className='catalog-search-icon' sx={searchIconSx} />
        <Box
          component='input'
          type='text'
          value={searchValue}
          onChange={(e: ChangeEvent<HTMLInputElement>) => onSearchChange?.(e.target.value)}
          placeholder={t("searchPlaceholder")}
          aria-label={t("searchPlaceholder")}
          disabled={!onSearchChange}
          sx={searchInputSx}
        />
        {searchValue && onSearchChange && (
          <Box component='button' type='button' onClick={() => onSearchChange("")} sx={clearBtnSx} aria-label={t("clearSearch")}>
            <CloseRoundedIcon sx={{ fontSize: 16 }} />
          </Box>
        )}
      </Box>

      <Box sx={statsSx}>
        <Typography sx={countTextSx}>
          {t("showingResults", {
            start: fmt(startItem, locale),
            end: fmt(endItem, locale),
            total: fmt(safeTotal, locale),
          })}
        </Typography>

        {effectiveTotalPages > 1 && (
          <Pagination
            count={effectiveTotalPages}
            page={safePage}
            onChange={(_, newPage) => {
              if (newPage !== safePage) onPageChange(newPage);
            }}
            size='small'
            shape='circular'
            siblingCount={1}
            boundaryCount={1}
          />
        )}
      </Box>
    </Box>
  );
}

export default ProductTopBar;