"use client";

import { Box } from "@/components/ui/box";
import { Skeleton } from "@/components/ui/skeleton";
import { tokens } from "@/theme/theme";

export function ProductCardSkeleton() {
  return (
    <Box
      variant="card"
      sx={{
        borderRadius: "20px",
        p: 1.5,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
      }}
    >
      <Skeleton
        variant="rectangular"
        sx={{
          width: "100%",
          height: { xs: 155, sm: 185, md: 200 },
        }}
      />
      <Box variant="stack" sx={{ flex: 1, px: 0.5, pt: 1.75, pb: 0.25 }}>
        <Box variant="rowBetween" sx={{ mb: 0.8 }}>
          <Skeleton width="35%" height={14} />
          <Skeleton width="25%" height={14} />
        </Box>
        <Skeleton width="90%" height={22} sx={{ mb: 1.5 }} />
        <Box
          variant="rowBetween"
          sx={{
            mt: "auto",
            pt: 1.25,
            borderTop: tokens.borderLineSubtle,
          }}
        >
          <Skeleton width="40%" height={24} />
          <Skeleton variant="rounded" width={34} height={34} />
        </Box>
      </Box>
    </Box>
  );
}

export default ProductCardSkeleton;
