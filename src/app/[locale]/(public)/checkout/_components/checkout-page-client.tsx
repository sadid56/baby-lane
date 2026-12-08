"use client";

import { Link, useRouter } from "@/i18n/routing";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box } from "@/components/ui/box";
import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";
import { AlertDialog } from "@/components/ui/alert-dialog";
import { CircularProgress } from "@/components/ui/spinner";

import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";

import { useCart } from "@/hooks/useCart";
import { usePromoCode } from "@/hooks/usePromoCode";
import { useProduct } from "@/query-client/products";
import { createOrder } from "@/server/actions/order.action";
import { authClient } from "@/lib/auth-client";

import { getCheckoutSchema, type CheckoutValues } from "./checkout-schema";
import { BN } from "./checkout-constants";
import { CheckoutForm } from "./checkout-form";
import { OrderSummary } from "./order-summary";
import { useToast } from "@/context/toast-context";
import { getAssetUrl } from "@/lib/storage";
import { tokens } from "@/theme/theme";
import { CheckoutStepperHeader } from "@/components/common/CheckoutStepperHeader";
import CheckoutPageSkeleton from "./checkout-page-skeleton";
import { useTranslations, useLocale } from "next-intl";
import { formatPrice, toBengaliNumber } from "@/lib/i18n-utils";

const formatCount = (val: number | string, locale: string): string => {
  if (locale === "bn") return toBengaliNumber(val);
  const n = typeof val === "string" ? Number(val) : val;
  return Number.isFinite(n) ? n.toLocaleString("en-US") : String(val);
};

const parsePositiveInt = (value: string | null, fallback: number): number => {
  const parsed = parseInt(value ?? "", 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

const dialogProductRowSx = {
  bgcolor: tokens.bgCanvas,
  borderRadius: "8px",
  p: 1.5,
  gap: 1.5,
  border: "none",
};

const dialogImgSx = {
  width: 52,
  height: 52,
  borderRadius: "6px",
  objectFit: "contain" as const,
  bgcolor: tokens.bgPanel,
  border: "none",
  p: 0.5,
  flexShrink: 0,
};

const dialogImgPlaceholderSx = {
  width: 52,
  height: 52,
  borderRadius: "6px",
  bgcolor: tokens.bgSubtle,
  flexShrink: 0,
};

const dialogTitleSx = {
  ...BN,
  fontWeight: 800,
  fontSize: 17,
  color: tokens.textPrimary,
};

const dialogProductTitleSx = {
  ...BN,
  fontSize: 13,
  fontWeight: 700,
  color: tokens.textPrimary,
  lineHeight: 1.35,
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical" as const,
  overflow: "hidden",
  mb: 0.5,
};

const successHeaderSx = {
  ...BN,
  fontSize: 18,
  fontWeight: 800,
  color: tokens.textPrimary,
  letterSpacing: "-0.01em",
};

const successBoxSx = {
  bgcolor: tokens.bgSubtle,
  borderRadius: "12px",
  p: 2,
  border: tokens.borderLineSubtle,
  gap: 1.1,
  fontSize: 13,
};

const orderIdChipSx = {
  fontFamily: "monospace",
  fontSize: 12,
  fontWeight: 700,
  color: tokens.textPrimary,
  bgcolor: tokens.bgPanel,
  border: tokens.borderLine,
  borderRadius: "6px",
  px: 1,
  py: 0.25,
};

const primaryActionSx = {
  ...BN,
  bgcolor: tokens.primary,
  color: tokens.textWhite,
  borderRadius: "8px",
  fontWeight: 700,
  fontSize: 14,
  textTransform: "none" as const,
  "&:hover": { bgcolor: tokens.primaryHover },
};

const mobileBarSx = {
  position: "fixed" as const,
  bottom: 0,
  left: 0,
  right: 0,
  zIndex: 50,
  display: { xs: "block", md: "none" },
  bgcolor: tokens.bgPanel,
  borderTop: tokens.borderLine,
  p: 1.5,
  boxShadow: tokens.shadowLg,
};

const mobileCtaSx = {
  ...primaryActionSx,
  py: 1.25,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 1,
  "&.Mui-disabled": {
    opacity: 0.6,
    bgcolor: tokens.primary,
    color: tokens.textWhite,
  },
};

interface ConfirmDialogProps {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
  img: string;
  title: string;
  count: number;
  totalAmount: number;
}

function ConfirmDialog({
  open,
  onCancel,
  onConfirm,
  img,
  title,
  count,
  totalAmount,
}: ConfirmDialogProps) {
  const t = useTranslations("checkout");
  const locale = useLocale();

  return (
    <AlertDialog
      open={open}
      onClose={onCancel}
      onConfirm={onConfirm}
      title={
        <Box variant="row" sx={{ gap: 1.25 }}>
          <Box
            variant="center"
            sx={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              bgcolor: tokens.primaryLight,
              fontSize: 18,
              flexShrink: 0,
            }}
          >
            🛒
          </Box>
          <Typography component="span" sx={dialogTitleSx}>
            {t("confirmOrderModalTitle")}
          </Typography>
        </Box>
      }
      description={t("confirmOrderModalDesc")}
      cancelText={t("cancel")}
      confirmText={t("confirm")}
      confirmVariant="primary"
    >
      <Box sx={{ px: 3, pb: 1 }}>
        <Box variant="row" sx={dialogProductRowSx}>
          {img ? (
            <Box
              component="img"
              src={getAssetUrl(img)}
              alt={title}
              sx={dialogImgSx}
            />
          ) : (
            <Box variant="center" sx={dialogImgPlaceholderSx}>
              <Inventory2OutlinedIcon
                sx={{ fontSize: 24, color: tokens.textMuted }}
              />
            </Box>
          )}

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography sx={dialogProductTitleSx}>{title}</Typography>
            <Box variant="row" sx={{ gap: 1 }}>
              <Typography
                sx={{ fontSize: 13, fontWeight: 800, color: tokens.primary }}
              >
                {formatPrice(totalAmount, locale)}
              </Typography>
              <Box
                sx={{
                  ...BN,
                  fontSize: 11,
                  color: tokens.textMuted,
                  bgcolor: tokens.bgPanel,
                  border: tokens.borderLine,
                  px: 0.75,
                  py: "1px",
                  borderRadius: "4px",
                  fontWeight: 600,
                }}
              >
                {t("itemsCount", { count: formatCount(count, locale) })}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </AlertDialog>
  );
}

interface OrderSuccessDialogProps {
  open: boolean;
  orderId: string;
  totalAmount: number;
  onClose: () => void;
  onContinue: () => void;
}

function OrderSuccessDialog({
  open,
  orderId,
  totalAmount,
  onClose,
  onContinue,
}: OrderSuccessDialogProps) {
  const t = useTranslations("checkout");
  const locale = useLocale();

  return (
    <AlertDialog
      open={open}
      onClose={onClose}
      title={
        <Box variant="row" sx={{ gap: 1.5 }}>
          <Box
            variant="center"
            sx={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              bgcolor: tokens.primaryLight,
              border: tokens.borderLinePrimary,
              color: tokens.primary,
              flexShrink: 0,
            }}
          >
            <CheckCircleRoundedIcon sx={{ fontSize: 22 }} />
          </Box>
          <Typography component="span" sx={successHeaderSx}>
            {t("orderSuccessTitle")}
          </Typography>
        </Box>
      }
      description={t("orderSuccessDesc")}
      cancelText={t("goToHome")}
      confirmText={t("continueShopping")}
      confirmVariant="primary"
      onConfirm={onContinue}
    >
      <Box sx={{ px: 3, pb: 0.5 }}>
        <Box variant="stack" sx={successBoxSx}>
          {orderId && (
            <Box variant="rowBetween">
              <Box component="span" sx={{ ...BN, color: tokens.textMuted }}>
                {t("orderId")}
              </Box>
              <Box
                component="span"
                title={orderId}
                sx={orderIdChipSx}
              >
                #{orderId.slice(0, 8).toUpperCase()}
              </Box>
            </Box>
          )}
          <Box variant="rowBetween">
            <Box component="span" sx={{ ...BN, color: tokens.textMuted }}>
              {t("paymentMethodLabel")}
            </Box>
            <Box
              component="span"
              sx={{ ...BN, fontWeight: 700, color: tokens.textPrimary }}
            >
              {t("paymentMethodValue")}
            </Box>
          </Box>
          <Box
            sx={{
              pt: 1.1,
              mt: 0.25,
              borderTop: `1px dashed ${tokens.borderDefault}`,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Box
              component="span"
              sx={{ ...BN, fontWeight: 600, color: tokens.textSecondary }}
            >
              {t("totalPayable")}
            </Box>
            <Box
              component="span"
              sx={{ fontWeight: 800, color: tokens.primary, fontSize: 17 }}
            >
              {formatPrice(totalAmount, locale)}
            </Box>
          </Box>
        </Box>
      </Box>
    </AlertDialog>
  );
}

function ProductNotFoundView() {
  const t = useTranslations("checkout");

  return (
    <Box
      variant="stack"
      sx={{
        minHeight: "60vh",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
        textAlign: "center",
      }}
    >
      <Box
        variant="center"
        sx={{
          width: 72,
          height: 72,
          borderRadius: "50%",
          bgcolor: tokens.bgCanvas,
          border: tokens.borderLine,
          mb: 2.5,
        }}
      >
        <Inventory2OutlinedIcon sx={{ fontSize: 32, color: tokens.textMuted }} />
      </Box>
      <Typography
        sx={{
          ...BN,
          fontSize: 24,
          fontWeight: 800,
          color: tokens.textPrimary,
          mb: 1,
        }}
      >
        {t("productNotFound")}
      </Typography>
      <Typography
        sx={{ ...BN, color: tokens.textMuted, mb: 3, fontSize: 14 }}
      >
        {t("productNotFoundDesc")}
      </Typography>
      <Button
        component={Link}
        href="/products"
        disableElevation
        sx={{ ...primaryActionSx, px: 3.5, py: 1.25 }}
      >
        {t("startShopping")}
      </Button>
    </Box>
  );
}

function CheckoutPageContent() {
  const t = useTranslations("checkout");
  const locale = useLocale();
  const toast = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();

  const buyNowSlug = searchParams.get("buyNow");
  const isBuyNow = !!buyNowSlug;
  const initialQty = parsePositiveInt(searchParams.get("qty"), 1);

  const {
    cart,
    totalPrice: cartTotal,
    updateQty,
    removeItem,
    clearCart,
    isLoaded,
  } = useCart();
  const { data: buyNowProduct, isLoading: isLoadingProduct } = useProduct(
    buyNowSlug ?? "",
  );

  const [localQty, setLocalQty] = useState(initialQty);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOrderConfirmed, setIsOrderConfirmed] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [pendingData, setPendingData] = useState<CheckoutValues | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderId: string;
    totalAmount: number;
  } | null>(null);

  const { data: session } = authClient.useSession();
  const { appliedPromo, removePromoCode } = usePromoCode(
    isBuyNow && buyNowProduct
      ? Number(buyNowProduct.discountPrice || buyNowProduct.price) * localQty
      : cartTotal,
  );

  useEffect(() => {
    if (!isBuyNow && isLoaded && cart.length === 0 && !isOrderConfirmed) {
      router.replace("/cart");
    }
  }, [isBuyNow, isLoaded, cart.length, isOrderConfirmed, router]);

  const schema = useMemo(() => getCheckoutSchema(t), [t]);

  const {
    control,
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      address: "",
      location: "inside_rajshahi",
    },
  });

  const locationValue = useWatch({ control, name: "location" });

  useEffect(() => {
    if (!session?.user) return;
    if (session.user.name) setValue("name", session.user.name);
    if (session.user.phoneNumber) setValue("phone", session.user.phoneNumber);
  }, [session, setValue]);

  const productsToOrder = isBuyNow
    ? buyNowProduct
      ? [
          {
            id: buyNowProduct.id,
            title: buyNowProduct.title,
            slug: buyNowProduct.slug,
            price: Number(buyNowProduct.price),
            discountPrice: buyNowProduct.discountPrice
              ? Number(buyNowProduct.discountPrice)
              : undefined,
            images: buyNowProduct.images,
            qty: localQty,
          },
        ]
      : []
    : cart;

  if (isBuyNow && isLoadingProduct) return <CheckoutPageSkeleton />;
  if (isBuyNow && !buyNowProduct) return <ProductNotFoundView />;
  if (!isBuyNow && !isOrderConfirmed && !isLoaded)
    return <CheckoutPageSkeleton />;
  if (!isBuyNow && !isOrderConfirmed && cart.length === 0) return null;

  const activeSubtotal = productsToOrder.reduce(
    (sum, item) =>
      sum + Number(item.discountPrice || item.price) * item.qty,
    0,
  );
  const originalSubtotal = productsToOrder.reduce(
    (sum, item) => sum + Number(item.price) * item.qty,
    0,
  );
  const discountAmount = Math.max(originalSubtotal - activeSubtotal, 0);
  const promoDiscount = appliedPromo?.discountAmount ?? 0;
  const deliveryCharge = locationValue === "inside_rajshahi" ? 70 : 120;
  const totalAmount = Math.max(activeSubtotal - promoDiscount, 0) + deliveryCharge;

  const firstItem = productsToOrder[0];
  const dialogImg = firstItem?.images?.[0] ?? "";
  const totalItemCount = productsToOrder.reduce((s, p) => s + p.qty, 0);
  const dialogTitle =
    productsToOrder.length > 1
      ? t("productsCount", {
          count: formatCount(productsToOrder.length, locale),
          items: formatCount(totalItemCount, locale),
        })
      : (firstItem?.title ?? "");

  const handleIncreaseQty = (id: string) => {
    if (isBuyNow) {
      setLocalQty((prev) => prev + 1);
      return;
    }
    const item = cart.find((i) => i.id === id);
    if (item) updateQty(id, item.qty + 1);
  };

  const handleDecreaseQty = (id: string) => {
    if (isBuyNow) {
      setLocalQty((prev) => Math.max(1, prev - 1));
      return;
    }
    const item = cart.find((i) => i.id === id);
    if (item) updateQty(id, Math.max(1, item.qty - 1));
  };

  const handleRemoveItem = (id: string) => {
    if (isBuyNow) {
      router.push(`/products/${buyNowProduct?.slug ?? ""}`);
      return;
    }
    removeItem(id);
  };

  const processOrder = async (data: CheckoutValues) => {
    setShowConfirm(false);
    setIsSubmitting(true);
    try {
      const orderItems = productsToOrder.map((item) => ({
        id: item.id,
        title: item.title,
        qty: item.qty,
        price: Number(item.discountPrice || item.price),
        image: item.images?.[0] || "",
      }));

      const res = await createOrder({
        customerName: data.name,
        phoneNumber: data.phone,
        address: data.address,
        city: data.location === "inside_rajshahi" ? "Rajshahi" : "All Bangladesh",
        items: orderItems,
        totalAmount,
        shippingCost: deliveryCharge,
        discountAmount,
        promoCode: appliedPromo?.code,
      });

      if (!res.success) {
        toast.error(res.message || t("genericError"));
        return;
      }

      setConfirmedOrder({
        orderId: res.data?.orderId ?? "",
        totalAmount: res.data?.totalAmount ?? totalAmount,
      });

      if (!isBuyNow) clearCart();
      removePromoCode();
      reset();
      setIsOrderConfirmed(true);
    } catch (err) {
      console.error("[checkout] createOrder failed:", err);
      toast.error(t("networkError"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInitialSubmit = (data: CheckoutValues) => {
    setPendingData(data);
    setShowConfirm(true);
  };

  const handleInvalidSubmit = (formErrors: typeof errors) => {
    for (const [key, value] of Object.entries(formErrors)) {
      if (key === "root") continue;
      const message = (value as { message?: string } | undefined)?.message;
      if (message) {
        toast.error(message);
        return;
      }
    }
  };

  return (
    <Box
      sx={{
        bgcolor: tokens.bgCanvas,
        minHeight: "100vh",
        pb: { xs: 12, md: 8 },
      }}
    >
      <ConfirmDialog
        open={showConfirm}
        onCancel={() => setShowConfirm(false)}
        onConfirm={() => {
          if (pendingData) processOrder(pendingData);
        }}
        img={dialogImg}
        title={dialogTitle}
        count={totalItemCount}
        totalAmount={totalAmount}
      />

      <OrderSuccessDialog
        open={isOrderConfirmed}
        orderId={confirmedOrder?.orderId ?? ""}
        totalAmount={confirmedOrder?.totalAmount ?? totalAmount}
        onClose={() => {
          setIsOrderConfirmed(false);
          router.push("/");
        }}
        onContinue={() => {
          setIsOrderConfirmed(false);
          router.push("/products");
        }}
      />

      <CheckoutStepperHeader
        currentStep="checkout"
        backHref={
          isBuyNow ? `/products/${buyNowProduct?.slug ?? ""}` : "/cart"
        }
        backLabel={isBuyNow ? t("backToProduct") : t("backToCart")}
      />

      <Box
        component="main"
        sx={{
          maxWidth: 1200,
          mx: "auto",
          px: { xs: 2, sm: 3 },
          pt: { xs: "8px", sm: "12px", md: "16px" },
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "1fr 380px" },
            gap: { xs: 3, md: 4 },
            alignItems: "start",
          }}
        >
          <Box>
            <CheckoutForm
              register={register}
              errors={errors}
              locationValue={locationValue}
              setValue={setValue}
              onSubmit={handleSubmit(
                handleInitialSubmit,
                handleInvalidSubmit,
              )}
            />
          </Box>

          <Box variant="stack" sx={{ gap: 3 }}>
            <OrderSummary
              products={productsToOrder}
              isBuyNow={isBuyNow}
              localQty={localQty}
              originalSubtotal={originalSubtotal}
              discountAmount={discountAmount}
              promoCode={appliedPromo?.code}
              promoDiscount={promoDiscount}
              deliveryCharge={deliveryCharge}
              totalAmount={totalAmount}
              onIncreaseQty={handleIncreaseQty}
              onDecreaseQty={handleDecreaseQty}
              onRemoveItem={handleRemoveItem}
              isSubmitting={isSubmitting}
            />
          </Box>
        </Box>
      </Box>

      <Box sx={mobileBarSx}>
        <Box sx={{ maxWidth: 600, mx: "auto" }}>
          <Box variant="rowBetween" sx={{ mb: 1 }}>
            <Box sx={{ display: "flex", alignItems: "baseline", gap: 0.75 }}>
              <Box
                component="span"
                sx={{ ...BN, fontSize: 13, color: tokens.textSecondary }}
              >
                {t("totalLabel")}
              </Box>
              <Box
                component="span"
                sx={{ fontSize: 18, fontWeight: 800, color: tokens.textPrimary }}
              >
                {formatPrice(totalAmount, locale)}
              </Box>
            </Box>
            <Box
              sx={{
                fontSize: 11,
                color: tokens.successText,
                fontWeight: 600,
                display: "inline-flex",
                alignItems: "center",
                gap: 0.5,
              }}
            >
              <SecurityOutlinedIcon sx={{ fontSize: 13 }} />
              {t("cashOnDelivery")}
            </Box>
          </Box>

          <Button
            type="submit"
            form="checkout-form"
            disabled={isSubmitting}
            fullWidth
            disableElevation
            sx={mobileCtaSx}
          >
            {isSubmitting ? (
              <>
                <CircularProgress size={16} sx={{ color: tokens.textWhite }} />
                <span>{t("processing")}</span>
              </>
            ) : (
              t("orderWithCod")
            )}
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<CheckoutPageSkeleton />}>
      <CheckoutPageContent />
    </Suspense>
  );
}