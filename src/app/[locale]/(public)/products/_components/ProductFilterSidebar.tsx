"use client";

import { useEffect, useRef, useState, type ReactNode, type SyntheticEvent } from "react";
import { Box } from "@/components/ui/box";
import { Typography } from "@/components/ui/typography";
import Collapse from "@mui/material/Collapse";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { toBengaliNumber } from "@/lib/i18n-utils";

import FilterListRoundedIcon from "@mui/icons-material/FilterListRounded";
import KeyboardArrowUpRoundedIcon from "@mui/icons-material/KeyboardArrowUpRounded";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import StarOutlineRoundedIcon from "@mui/icons-material/StarOutlineRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

import { tokens } from "@/theme/theme";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, MenuItem } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";

export interface CategoryItem {
  id?: string;
  name: string;
  slug: string;
  icon?: string | null;
  count?: number;
}

export interface BrandItem {
  name: string;
  count: number;
}

export interface ProductFilterSidebarProps {
  categories: CategoryItem[];
  activeCategory: string;
  onSelectCategory: (slug: string) => void;
  minPrice: number | null;
  maxPrice: number | null;
  onPriceChange: (min: number | null, max: number | null) => void;
  brand: string;
  onBrandChange: (brand: string) => void;
  brands?: BrandItem[];
  inStock: boolean | null;
  onInStockChange: (inStock: boolean | null) => void;
  onSale: boolean | null;
  onOnSaleChange: (onSale: boolean | null) => void;
  featured: boolean | null;
  onFeaturedChange: (featured: boolean | null) => void;
  rating: number | null;
  onRatingChange: (rating: number | null) => void;
  hasActiveFilters: boolean;
  onClearAll: () => void;
  isMobileDrawer?: boolean;
  onCloseMobileDrawer?: () => void;
  totalProductsCount: number;
}

const MAX_SLIDER_PRICE = 10000;
const EMPTY_BRANDS: BrandItem[] = [];

const PRICE_PRESETS: ReadonlyArray<{ min: number | null; max: number | null }> = [
  { min: null, max: 1000 },
  { min: 1000, max: 3000 },
  { min: 3000, max: 10000 },
  { min: 10000, max: null },
];

const fmtNum = (n: number, locale: string) => (locale === "bn" ? toBengaliNumber(n) : n.toLocaleString("en-US"));

const toSliderValue = (min: number | null, max: number | null): [number, number] => [
  min !== null && min >= 0 ? min : 0,
  max !== null && max > 0 ? max : MAX_SLIDER_PRICE,
];

const matchesPricePreset = (
  preset: { min: number | null; max: number | null },
  minPrice: number | null,
  maxPrice: number | null,
): boolean => {
  const presetMin = preset.min ?? 0;
  const presetMax = preset.max ?? MAX_SLIDER_PRICE;
  const currentMin = minPrice ?? 0;
  const currentMax = maxPrice ?? MAX_SLIDER_PRICE;
  return presetMin === currentMin && presetMax === currentMax;
};

const presetLabel = (preset: { min: number | null; max: number | null }, locale: string): string => {
  if (preset.min === null) return `Under ৳${fmtNum(preset.max!, locale)}`;
  if (preset.max === null) return `৳${fmtNum(preset.min, locale)}+`;
  return `৳${fmtNum(preset.min, locale)} - ৳${fmtNum(preset.max, locale)}`;
};

const focusRingSx = {
  "&:focus-visible": {
    outline: "2px solid",
    outlineColor: tokens.primary,
    outlineOffset: 2,
  },
};

const sectionCardSx = {
  bgcolor: "#FFFFFF",
  borderRadius: "14px",
  p: 1.5,
  border: "1px solid rgba(0, 0, 0, 0.06)",
  boxShadow: "0 1px 3px rgba(0, 0, 0, 0.03)",
  transition: "all 0.2s ease",
  "&:hover": {
    borderColor: "rgba(232, 74, 138, 0.28)",
    boxShadow: "0 4px 12px rgba(232, 74, 138, 0.06)",
  },
};

const sectionHeaderSx = {
  all: "unset" as const,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",
  cursor: "pointer",
  userSelect: "none" as const,
  ...focusRingSx,
};

const sectionTitleSx = {
  fontSize: "0.8125rem",
  fontWeight: 700,
  color: tokens.textPrimary,
};

const brandRowSx = (checked: boolean) => ({
  all: "unset" as const,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",
  cursor: "pointer",
  userSelect: "none" as const,
  px: 0.75,
  py: 0.25,
  borderRadius: "8px",
  bgcolor: checked ? "rgba(232, 74, 138, 0.08)" : "transparent",
  transition: "background-color 0.15s ease",
  "&:hover": {
    bgcolor: checked ? "rgba(232, 74, 138, 0.12)" : "rgba(0, 0, 0, 0.02)",
  },
  ...focusRingSx,
});

const ratingRowSx = (active: boolean) => ({
  all: "unset" as const,
  display: "flex",
  alignItems: "center",
  width: "100%",
  gap: 0.75,
  cursor: "pointer",
  px: 1,
  py: 0.35,
  borderRadius: "8px",
  bgcolor: active ? "rgba(232, 74, 138, 0.12)" : "#F8FAFC",
  border: `1px solid ${active ? "rgba(232, 74, 138, 0.3)" : "rgba(0, 0, 0, 0.04)"}`,
  ...focusRingSx,
});

const toggleRowSx = {
  all: "unset" as const,
  display: "flex",
  alignItems: "center",
  width: "100%",
  gap: 0.75,
  cursor: "pointer",
  px: 0.5,
  py: 0.25,
  ...focusRingSx,
};

const linkButtonSx = {
  background: "none",
  border: "none",
  color: tokens.primary,
  fontSize: "0.75rem",
  fontWeight: 600,
  cursor: "pointer",
  p: 0,
  px: 0.75,
  "&:hover": { textDecoration: "underline" },
  ...focusRingSx,
};

const promoCardSx = {
  position: "relative",
  borderRadius: "14px",
  overflow: "hidden",
  bgcolor: "#07131F",
  backgroundImage: "radial-gradient(at 100% 100%, rgba(232, 74, 138, 0.35) 0px, transparent 60%)",
  border: "1px solid rgba(232, 74, 138, 0.25)",
  p: 1.5,
  color: "#FFFFFF",
  mt: 0.5,
};

const presetButtonSx = {
  fontSize: "0.6875rem",
  py: 0.45,
  px: 0.75,
  minHeight: 28,
  whiteSpace: "nowrap",
  justifyContent: "center",
};

const headerBarSx = (isMobile: boolean) => ({
  bgcolor: "#0B131D",
  color: "#FFFFFF",
  borderRadius: isMobile ? 0 : "14px",
  p: isMobile ? 1.75 : 1.5,
  px: 2,
  border: "none",
  borderBottom: isMobile ? "1px solid rgba(232, 74, 138, 0.2)" : "none",
  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
  position: isMobile ? "sticky" : "static",
  top: 0,
  zIndex: 10,
  flexShrink: 0,
  touchAction: isMobile ? "none" : "auto",
});

const bodySx = (isMobile: boolean) => ({
  gap: 1.25,
  p: isMobile ? 1.5 : 0,
  pb: isMobile ? 3 : 0,
  flexGrow: isMobile ? 1 : 0,
  flexShrink: isMobile ? 1 : 0,
  flexBasis: isMobile ? "0px" : "auto",
  minHeight: 0,
  overflowY: isMobile ? "auto" : "visible",
  overscrollBehavior: "contain",
  WebkitOverflowScrolling: "touch",
  touchAction: "pan-y",
});

const mobileFooterSx = {
  flexShrink: 0,
  bgcolor: "#FFFFFF",
  borderTop: tokens.borderLine,
  p: 1.5,
  px: 2,
  pb: "max(14px, env(safe-area-inset-bottom, 14px))",
  gap: 1.25,
  boxShadow: "0 -4px 16px rgba(15, 23, 42, 0.08)",
  zIndex: 10,
  touchAction: "none",
};

interface FilterSectionProps {
  title: string;
  icon?: ReactNode;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}

function FilterSection({ title, icon, open, onToggle, children }: FilterSectionProps) {
  return (
    <Box sx={sectionCardSx}>
      <Box component='button' type='button' onClick={onToggle} aria-expanded={open} sx={{ ...sectionHeaderSx, mb: open ? 0.75 : 0 }}>
        <Box variant='row' sx={{ gap: 0.75 }}>
          {icon}
          <Typography sx={sectionTitleSx}>{title}</Typography>
        </Box>
        {open ? (
          <KeyboardArrowUpRoundedIcon sx={{ fontSize: 18, color: tokens.textSecondary }} />
        ) : (
          <KeyboardArrowDownRoundedIcon sx={{ fontSize: 18, color: tokens.textSecondary }} />
        )}
      </Box>
      <Collapse in={open}>{children}</Collapse>
    </Box>
  );
}

interface ToggleRowProps {
  label: string;
  checked: boolean;
  onToggle: () => void;
}

function ToggleRow({ label, checked, onToggle }: ToggleRowProps) {
  return (
    <Box component='button' type='button' role='checkbox' aria-checked={checked} onClick={onToggle} sx={toggleRowSx}>
      <Checkbox checked={checked} size='small' tabIndex={-1} sx={{ pointerEvents: "none" }} />
      <Typography sx={{ fontSize: "0.8125rem", color: tokens.textPrimary }}>{label}</Typography>
    </Box>
  );
}

export function ProductFilterSidebar({
  categories,
  activeCategory,
  onSelectCategory,
  minPrice,
  maxPrice,
  onPriceChange,
  brand,
  onBrandChange,
  brands = EMPTY_BRANDS,
  inStock,
  onInStockChange,
  onSale,
  onOnSaleChange,
  featured,
  onFeaturedChange,
  rating,
  onRatingChange,
  hasActiveFilters,
  onClearAll,
  isMobileDrawer = false,
  onCloseMobileDrawer,
  totalProductsCount,
}: ProductFilterSidebarProps) {
  const t = useTranslations("products");
  const locale = useLocale();
  const [open, setOpen] = useState({
    price: true,
    brand: true,
    rating: false,
    availability: false,
  });
  const [showAllBrands, setShowAllBrands] = useState(false);
  const draggingRef = useRef(false);
  const [sliderVal, setSliderVal] = useState<number[]>(() => toSliderValue(minPrice, maxPrice));

  useEffect(() => {
    if (draggingRef.current) return;
    const next = toSliderValue(minPrice, maxPrice);
    setSliderVal((prev) => (prev[0] === next[0] && prev[1] === next[1] ? prev : next));
  }, [minPrice, maxPrice]);

  const toggle = (key: keyof typeof open) => setOpen((o) => ({ ...o, [key]: !o[key] }));

  const brandLower = brand.toLowerCase();
  const filteredBrands = showAllBrands ? brands : brands.slice(0, 5);

  const closeIfMobile = () => {
    if (isMobileDrawer) onCloseMobileDrawer?.();
  };

  const handleClearAll = () => {
    setShowAllBrands(false);
    onClearAll();
    closeIfMobile();
  };

  const handleSliderChange = (_: Event, newValue: number | number[]) => {
    if (!Array.isArray(newValue)) return;
    draggingRef.current = true;
    setSliderVal(newValue);
  };

  const handleSliderCommitted = (_: SyntheticEvent | Event, newValue: number | number[]) => {
    draggingRef.current = false;
    if (!Array.isArray(newValue)) return;
    const [min, max] = newValue;
    onPriceChange(min > 0 ? min : null, max < MAX_SLIDER_PRICE ? max : null);
  };

  const toggleFlag = (current: boolean | null, set: (v: boolean | null) => void) => {
    set(current ? null : true);
    closeIfMobile();
  };

  const categoryValue = categories.some((c) => c.slug === activeCategory) ? activeCategory : "all";

  return (
    <Box
      variant='stack'
      sx={{
        height: isMobileDrawer ? "100%" : "auto",
        maxHeight: isMobileDrawer ? "100%" : "unset",
        overflow: "hidden",
        gap: isMobileDrawer ? 0 : 1.25,
      }}
    >
      <Box variant='rowBetween' sx={headerBarSx(isMobileDrawer)}>
        <Box variant='row' sx={{ gap: 1.25 }}>
          <FilterListRoundedIcon sx={{ fontSize: 20, color: tokens.primary }} />
          <Typography sx={{ fontWeight: 700, fontSize: "0.9375rem", color: "#FFFFFF" }}>{t("filterProducts")}</Typography>
        </Box>

        <Box variant='row' sx={{ gap: 1 }}>
          {hasActiveFilters && !isMobileDrawer && (
            <Typography component='button' type='button' onClick={handleClearAll} sx={{ ...linkButtonSx, fontSize: "0.8125rem" }}>
              {t("clearAll")}
            </Typography>
          )}

          {isMobileDrawer && onCloseMobileDrawer && (
            <IconButton onClick={onCloseMobileDrawer} size='small' color='inherit' aria-label='Close'>
              <CloseRoundedIcon sx={{ fontSize: 20 }} />
            </IconButton>
          )}
        </Box>
      </Box>

      <Box variant='stack' sx={bodySx(isMobileDrawer)}>
        <Box sx={sectionCardSx}>
          <Typography sx={{ ...sectionTitleSx, mb: 0.75 }}>{t("category")}</Typography>

          <Select
            size='small'
            value={categoryValue}
            onChange={(e) => {
              onSelectCategory(String(e.target.value));
              closeIfMobile();
            }}
            IconComponent={KeyboardArrowDownRoundedIcon}
            fullWidth
          >
            {categories.map((cat) => {
              const countVal = cat.slug === "all" ? totalProductsCount : cat.count;
              const countLabel = countVal != null ? `(${fmtNum(countVal, locale)})` : "";
              const displayName = cat.slug === "all" ? t("allProducts") : cat.name;
              return (
                <MenuItem key={cat.slug} value={cat.slug}>
                  {displayName} {countLabel}
                </MenuItem>
              );
            })}
          </Select>
        </Box>

        <FilterSection title={t("priceRange")} open={open.price} onToggle={() => toggle("price")}>
          <Box sx={{ px: 0.5, pt: 0.25, pb: 0.25 }}>
            <Slider
              value={sliderVal}
              onChange={handleSliderChange}
              onChangeCommitted={handleSliderCommitted}
              min={0}
              max={MAX_SLIDER_PRICE}
              step={100}
              valueLabelDisplay='auto'
              valueLabelFormat={(v) => `৳${fmtNum(v, locale)}`}
            />
          </Box>

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mt: -0.25,
              mb: 0.75,
            }}
          >
            <Typography sx={{ fontSize: "0.6875rem", color: tokens.textSecondary, fontWeight: 600 }}>
              ৳{fmtNum(sliderVal[0], locale)}
            </Typography>
            <Typography sx={{ fontSize: "0.6875rem", color: tokens.textSecondary, fontWeight: 600 }}>
              ৳{fmtNum(sliderVal[1], locale)}
              {sliderVal[1] >= MAX_SLIDER_PRICE ? "+" : ""}
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: 0.75,
            }}
          >
            {PRICE_PRESETS.map((p, i) => {
              const isSelected = matchesPricePreset(p, minPrice, maxPrice);
              return (
                <Button
                  key={i}
                  variant={isSelected ? "primary" : "outline"}
                  size='sm'
                  sx={presetButtonSx}
                  onClick={() => {
                    setSliderVal([p.min ?? 0, p.max ?? MAX_SLIDER_PRICE]);
                    onPriceChange(p.min, p.max);
                    closeIfMobile();
                  }}
                >
                  {presetLabel(p, locale)}
                </Button>
              );
            })}
          </Box>
        </FilterSection>

        {brands.length > 0 && (
          <FilterSection title={t("brand")} open={open.brand} onToggle={() => toggle("brand")}>
            <Box variant='stack' sx={{ gap: 0.25, pt: 0.25 }}>
              {filteredBrands.map((b) => {
                const isChecked = brandLower === b.name.toLowerCase();
                return (
                  <Box
                    key={b.name}
                    component='button'
                    type='button'
                    role='checkbox'
                    aria-checked={isChecked}
                    onClick={() => {
                      onBrandChange(isChecked ? "" : b.name);
                      closeIfMobile();
                    }}
                    sx={brandRowSx(isChecked)}
                  >
                    <Box variant='row' sx={{ gap: 0.75 }}>
                      <Checkbox checked={isChecked} size='small' tabIndex={-1} sx={{ pointerEvents: "none" }} />
                      <Typography
                        sx={{
                          fontSize: "0.8125rem",
                          color: isChecked ? tokens.primary : tokens.textPrimary,
                          fontWeight: isChecked ? 600 : 400,
                        }}
                      >
                        {b.name}
                      </Typography>
                    </Box>
                    <Typography sx={{ fontSize: "0.6875rem", color: tokens.textDisabled }}>({b.count})</Typography>
                  </Box>
                );
              })}

              {brands.length > 5 && (
                <Typography component='button' type='button' onClick={() => setShowAllBrands((v) => !v)} sx={linkButtonSx}>
                  {showAllBrands ? `${t("showLess")} ▴` : `${t("showMore")} ▾`}
                </Typography>
              )}
            </Box>
          </FilterSection>
        )}

        <FilterSection
          title={t("rating")}
          icon={<StarOutlineRoundedIcon sx={{ fontSize: 16, color: tokens.textSecondary }} />}
          open={open.rating}
          onToggle={() => toggle("rating")}
        >
          <Box variant='stack' sx={{ gap: 0.5, pt: 0.25 }}>
            {[4, 3].map((val) => {
              const isActive = rating === val;
              return (
                <Box
                  key={val}
                  component='button'
                  type='button'
                  role='checkbox'
                  aria-checked={isActive}
                  onClick={() => {
                    onRatingChange(isActive ? null : val);
                    closeIfMobile();
                  }}
                  sx={ratingRowSx(isActive)}
                >
                  <StarRoundedIcon sx={{ fontSize: 16, color: tokens.warning }} />
                  <Typography
                    sx={{
                      fontSize: "0.8125rem",
                      color: isActive ? tokens.primary : tokens.textPrimary,
                      fontWeight: isActive ? 600 : 400,
                    }}
                  >
                    {fmtNum(val, locale)}.0★ {t("ratingAbove")}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </FilterSection>

        <FilterSection
          title={t("availability")}
          icon={<CheckCircleOutlineRoundedIcon sx={{ fontSize: 16, color: tokens.textSecondary }} />}
          open={open.availability}
          onToggle={() => toggle("availability")}
        >
          <Box variant='stack' sx={{ gap: 0.25, pt: 0.25 }}>
            <ToggleRow label={t("inStockOnly")} checked={!!inStock} onToggle={() => toggleFlag(inStock, onInStockChange)} />
            <ToggleRow label={t("onSale")} checked={!!onSale} onToggle={() => toggleFlag(onSale, onOnSaleChange)} />
            <ToggleRow label={t("featured")} checked={!!featured} onToggle={() => toggleFlag(featured, onFeaturedChange)} />
          </Box>
        </FilterSection>

        <Box sx={promoCardSx}>
          <Typography sx={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>{t("saveMore")}</Typography>
          <Typography sx={{ fontSize: "0.9375rem", fontWeight: 800, mb: 1, letterSpacing: "-0.01em" }}>{t("shopSmarter")}</Typography>

          <Button component={Link} href='/products?onSale=true' variant='primary' size='sm' onClick={closeIfMobile}>
            {t("viewDeals")}
          </Button>
        </Box>
      </Box>

      {isMobileDrawer && onCloseMobileDrawer && (
        <Box variant='row' sx={mobileFooterSx}>
          {hasActiveFilters && (
            <Button variant='outline' size='sm' onClick={handleClearAll}>
              {t("reset")}
            </Button>
          )}
          <Box sx={{ flexGrow: 1 }}>
            <Button variant='primary' fullWidth onClick={onCloseMobileDrawer}>
              {t("viewProducts", { count: fmtNum(totalProductsCount, locale) })}
            </Button>
          </Box>
        </Box>
      )}
    </Box>
  );
}

export default ProductFilterSidebar;