"use client";

import { useRouter } from "next/navigation";

import { Box } from "@/components/ui/box";
import { Typography } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

import { ProductForm } from "@/components/admin/product-form";

export default function CreateProductPage() {
  const router = useRouter();

  return (
    <Box variant="stack" sx={{ gap: 3 }}>
      <Box variant="row" sx={{ gap: 0.5 }}>
        <Button variant='text' disableElevation onClick={() => router.back()} aria-label='Go back'>
          <ArrowBackIcon sx={{ fontSize: 18 }} />
        </Button>
        <Typography preset="pageTitle"
          component='h1'
        >
          Create Product
        </Typography>
      </Box>

      <Box
        sx={{
          bgcolor: "background.paper",
          borderRadius: "8px",
          border: "1px solid",
          borderColor: "divider",
          p: 3,
          display: "flex",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <ProductForm />
      </Box>
    </Box>
  );
}
