"use client";

import { Suspense } from "react";
import { Box } from "@/components/ui/box";
import { Skeleton } from "@/components/ui/skeleton";
import { DashboardHeader } from "@/components/admin/dashboard-header";
import { OrdersClient } from "./_components/orders-client";

export default function OrdersPage() {
  return (
    <Box variant="stack" sx={{ gap: 3 }}>
      <DashboardHeader
        title='Orders'
        description='Manage and track all customer checkout attempts.'
      />

      <Suspense
        fallback={
          <Box variant="stack" sx={{ gap: 2 }}>
            <Skeleton variant="rounded" animation="wave" width="100%" height={44} />
            <Skeleton variant="rounded" animation="wave" width="100%" height={260} />
          </Box>
        }
      >
        <OrdersClient />
      </Suspense>
    </Box>
  );
}
