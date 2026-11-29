"use client";

import { Suspense, useCallback, useMemo, useState } from "react";
import { parseAsString, parseAsInteger, parseAsBoolean } from "nuqs";
import { useTranslations } from "next-intl";
import { Box } from "@/components/ui/box";
import { SectionContainer } from "@/components/common/SectionContainer";
import { tokens } from "@/theme/theme";
import { Skeleton } from "@/components/ui/skeleton";
import { Pagination } from "@/components/ui/pagination";
import { Drawer } from "@/components/ui/drawer";
import { EmptyState } from "@/components/ui/empty-state";

import { useProducts, useBrands } from "@/query-client/products";
import { useCategories } from "@/query-client/categories";
import { useDebounce } from "@/hooks/use-debounce";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";
import { useListQuery } from "@/hooks/use-list-query";
import { ProductCard } from "../../_components/ProductCard";
import { ProductCardSkeleton } from "../../_components/ProductCardSkeleton";
import { ProductFilterSidebar, type CategoryItem } from "./ProductFilterSidebar";
import { ProductTopBar } from "./ProductTopBar";

const ITEMS_PER_PAGE = 12;
const SKELETON_COUNT = 8;
const SEARCH_DEBOUNCE_MS = 300;

const SHALLOW = { shallow: false } as const;

const PRODUCT_FILTER_PARSERS = {
  category: parseAsString.withDefault("all").withOptions(SHALLOW),
  brand: parseAsString.withDefault("").withOptions(SHALLOW),
  minPrice: parseAsInteger.withOptions(SHALLOW),
  maxPrice: parseAsInteger.withOptions(SHALLOW),
  inStock: parseAsBoolean.withOptions(SHALLOW),
  onSale: parseAsBoolean.withOptions(SHALLOW),
  filter: parseAsString.withOptions(SHALLOW),
  featured: parseAsBoolean.withOptions(SHALLOW),
  rating: parseAsInteger.withOptions(SHALLOW),
  page: parseAsInteger.withDefault(1).withOptions(SHALLOW),
};

const PRODUCT_GRID_SX = {
  display: "grid",
  gridTemplateColumns: {
    xs: "repeat(2, minmax(0, 1fr))",
    sm: "repeat(2, minmax(0, 1fr))",
    md: "repeat(2, minmax(0, 1fr))",
    lg: "repeat(3, minmax(0, 1fr))",
    xl: "repeat(4, minmax(0, 1fr))",
  },
  gap: { xs: 1.5, sm: 2 },
} as const;

function ProductSkeletonGrid() {
  return (
    <Box sx={PRODUCT_GRID_SX}>
      {Array.from({ length: SKELETON_COUNT }, (_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </Box>
  );
}

function PageFallback() {
  return (
    <Box variant="center"
      sx={{ bgcolor: tokens.bgCanvas,
        minHeight: "100vh" }}
    >
      <Box variant="stack" sx={{ alignItems: "center", gap: 2 }}>
        <Skeleton variant='rectangular' width={280} height={40} />
        <Skeleton variant='rectangular' width={600} height={300} />
      </Box>
    </Box>
  );
}

function ShopPageContent() {
  const t = useTranslations("products");
  const {
    search,
    category,
    brand,
    minPrice,
    maxPrice,
    inStock,
    onSale,
    filter,
    featured,
    rating,
    page,
    setSearch,
    setQuery,
  } = useListQuery(PRODUCT_FILTER_PARSERS);

  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  useBodyScrollLock(mobileDrawerOpen);

  const debouncedSearch = useDebounce(search, SEARCH_DEBOUNCE_MS);
  const { data: categoriesData } = useCategories();
  const { data: brandsData = [] } = useBrands();

  const isSaleActive = Boolean(onSale || filter === "offers");

  const { data: productsData, isLoading } = useProducts({
    search: debouncedSearch || undefined,
    category: category === "all" ? undefined : category,
    brand: brand || undefined,
    minPrice: minPrice !== null && minPrice >= 0 ? minPrice : undefined,
    maxPrice: maxPrice !== null && maxPrice >= 0 ? maxPrice : undefined,
    inStock: inStock || undefined,
    onSale: isSaleActive || undefined,
    featured: featured || undefined,
    rating: rating || undefined,
    page: page || 1,
    limit: ITEMS_PER_PAGE,
  });

  const totalProducts = productsData?.total ?? 0;
  const totalPages = productsData?.totalPages ?? 1;
  const products = productsData?.products ?? [];
  const currentPage = page || 1;

  const categories: CategoryItem[] = useMemo(
    () => [
      { id: "all", name: "All Products", slug: "all", count: productsData?.total },
      ...(categoriesData ?? []).map((c) => ({
        id: c.slug,
        name: c.name,
        slug: c.slug,
        icon: c.icon,
        count: undefined,
      })),
    ],
    [categoriesData, productsData?.total],
  );

  const activeFilterCount = useMemo(() => {
    let n = 0;
    if (search.trim()) n++;
    if (category && category !== "all") n++;
    if (brand.trim()) n++;
    if (minPrice !== null || maxPrice !== null) n++;
    if (inStock) n++;
    if (isSaleActive) n++;
    if (featured) n++;
    if (rating !== null) n++;
    return n;
  }, [search, category, brand, minPrice, maxPrice, inStock, isSaleActive, featured, rating]);

  const hasActiveFilters = activeFilterCount > 0;

  const handleClearAll = useCallback(() => {
    void setQuery({
      search: null,
      category: null,
      brand: null,
      minPrice: null,
      maxPrice: null,
      inStock: null,
      onSale: null,
      filter: null,
      featured: null,
      rating: null,
      page: null,
    });
  }, [setQuery]);

  const handlePriceChange = useCallback(
    (min: number | null, max: number | null) => {
      void setQuery({
        minPrice: min !== null ? Math.max(0, min) : null,
        maxPrice: max !== null ? Math.max(0, max) : null,
        page: null,
      });
    },
    [setQuery],
  );

  const handleSelectCategory = useCallback(
    (slug: string) => {
      void setQuery({
        category: slug === "all" ? null : slug,
        page: null,
      });
    },
    [setQuery],
  );

  const handleBrandChange = useCallback(
    (val: string) => {
      void setQuery({
        brand: val || null,
        page: null,
      });
    },
    [setQuery],
  );

  const handleInStockChange = useCallback(
    (val: boolean | null) => {
      void setQuery({
        inStock: val,
        page: null,
      });
    },
    [setQuery],
  );

  const handleOnSaleChange = useCallback(
    (val: boolean | null) => {
      void setQuery({
        onSale: val,
        filter: null,
        page: null,
      });
    },
    [setQuery],
  );

  const handleFeaturedChange = useCallback(
    (val: boolean | null) => {
      void setQuery({
        featured: val,
        page: null,
      });
    },
    [setQuery],
  );

  const handleRatingChange = useCallback(
    (val: number | null) => {
      void setQuery({
        rating: val,
        page: null,
      });
    },
    [setQuery],
  );

  const handleSearchChange = useCallback(
    (val: string) => {
      setSearch(val ? val : null);
    },
    [setSearch],
  );

  const handlePageSelect = useCallback(
    (newPage: number) => {
      void setQuery({ page: newPage === 1 ? null : newPage });
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.dispatchEvent(new Event("babylane:show-navbar"));
    },
    [setQuery],
  );

  const handleOpenMobileFilters = useCallback(() => setMobileDrawerOpen(true), []);
  const handleCloseMobileFilters = useCallback(() => setMobileDrawerOpen(false), []);

  const filterSidebarProps = useMemo(
    () => ({
      categories,
      activeCategory: category,
      onSelectCategory: handleSelectCategory,
      minPrice,
      maxPrice,
      onPriceChange: handlePriceChange,
      brand,
      onBrandChange: handleBrandChange,
      brands: brandsData,
      inStock,
      onInStockChange: handleInStockChange,
      onSale: isSaleActive,
      onOnSaleChange: handleOnSaleChange,
      featured,
      onFeaturedChange: handleFeaturedChange,
      rating,
      onRatingChange: handleRatingChange,
      hasActiveFilters,
      activeFilterCount,
      onClearAll: handleClearAll,
      totalProductsCount: totalProducts,
    }),
    [
      categories,
      category,
      handleSelectCategory,
      minPrice,
      maxPrice,
      handlePriceChange,
      brand,
      handleBrandChange,
      brandsData,
      inStock,
      handleInStockChange,
      isSaleActive,
      handleOnSaleChange,
      featured,
      handleFeaturedChange,
      rating,
      handleRatingChange,
      hasActiveFilters,
      activeFilterCount,
      handleClearAll,
      totalProducts,
    ],
  );

  return (
    <Box sx={{ bgcolor: tokens.bgCanvas, minHeight: "100vh", color: tokens.textPrimary }}>
      <SectionContainer
        component='div'
        sx={{
          pt: { xs: "8px", sm: "12px", md: "16px" },
          pb: { xs: 6, md: 10 },
        }}
      >
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: { md: 2.5, lg: 2.5 } }}>
          <Box
            component='aside'
            sx={{
              display: { xs: "none", md: "block" },
              width: { md: 245, lg: 260 },
              flexShrink: 0,
              position: "sticky",
              top: 16,
              maxHeight: "calc(100vh - 32px)",
              overflowY: "auto",
              overscrollBehavior: "contain",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              "&::-webkit-scrollbar": { display: "none" },
              pb: 4,
            }}
          >
            <ProductFilterSidebar {...filterSidebarProps} />
          </Box>

          <Box component='main' sx={{ flex: 1, minWidth: 0 }}>
            <ProductTopBar
              totalProducts={totalProducts}
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageSelect}
              limit={ITEMS_PER_PAGE}
              onOpenMobileFilters={handleOpenMobileFilters}
              activeFilterCount={activeFilterCount}
              searchValue={search}
              onSearchChange={handleSearchChange}
            />

            {isLoading ? (
              <ProductSkeletonGrid />
            ) : products.length === 0 ? (
              <EmptyState
                title={t("emptyTitle")}
                description={t("emptyDesc")}
                actionText={t("clearAll")}
                onAction={handleClearAll}
              />
            ) : (
              <Box sx={PRODUCT_GRID_SX}>
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </Box>
            )}

            {totalPages > 1 && (
              <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
                <Pagination count={totalPages} page={currentPage} onChange={(_, newPage) => handlePageSelect(newPage)} />
              </Box>
            )}
          </Box>
        </Box>
      </SectionContainer>

      <Drawer
        anchor='left'
        open={mobileDrawerOpen}
        onClose={handleCloseMobileFilters}
        disableScrollLock={true}
        slotProps={{
          paper: {
            sx: {
              width: { xs: "86vw", sm: 360 },
              maxWidth: 380,
              bgcolor: tokens.bgCanvas,
              display: "flex",
              flexDirection: "column",
              height: "100%",
              maxHeight: "100%",
              overflow: "hidden",
              overscrollBehavior: "contain",
            },
          },
          backdrop: { sx: { overscrollBehavior: "contain" } },
        }}
      >
        <ProductFilterSidebar {...filterSidebarProps} isMobileDrawer onCloseMobileDrawer={handleCloseMobileFilters} />
      </Drawer>
    </Box>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<PageFallback />}>
      <ShopPageContent />
    </Suspense>
  );
}