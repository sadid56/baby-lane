import { Box } from "@/components/ui/box";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { tokens } from "@/theme/theme";

interface AuthFormSkeletonProps {
  type: "signin" | "signup";
}

export function AuthFormSkeleton({ type }: AuthFormSkeletonProps) {
  return (
    <Card sx={{ width: "100%" }}>
      {/* Title & Subtitle */}
      <Box variant="stack" sx={{ mb: 3.5, alignItems: "center" }}>
        <Skeleton variant='rounded' width='55%' height={30} sx={{ mb: 1 }} />
        <Skeleton variant='rounded' width='75%' height={18} />
      </Box>

      {/* Social Auth (Google Button) */}
      <Skeleton variant='rounded' width='100%' height={44} />

      {/* Divider */}
      <Box variant="center" sx={{ position: "relative", my: 2.8 }}>
        <Box sx={{ width: "100%", height: "1px", bgcolor: tokens.borderDefault }} />
        <Skeleton
          variant='rounded'
          width={36}
          height={16}
          sx={{ position: "absolute" }}
        />
      </Box>

      {/* Form Inputs */}
      <Box variant="stack" sx={{ gap: 2 }}>
        {type === "signup" && (
          <Box variant="stack" sx={{ gap: 0.75 }}>
            <Skeleton variant='rounded' width={80} height={16} />
            <Skeleton variant='rounded' width='100%' height={46} />
          </Box>
        )}

        {/* Email Field */}
        <Box variant="stack" sx={{ gap: 0.75 }}>
          <Skeleton variant='rounded' width={60} height={16} />
          <Skeleton variant='rounded' width='100%' height={46} />
        </Box>

        {/* Password Field */}
        <Box variant="stack" sx={{ gap: 0.75 }}>
          <Skeleton variant='rounded' width={75} height={16} />
          <Skeleton variant='rounded' width='100%' height={46} />
        </Box>

        {/* Submit Button */}
        <Skeleton variant='rounded' width='100%' height={48} sx={{ mt: 0.5 }} />
      </Box>

      {/* Footer Link */}
      <Box
        sx={{
          mt: 3,
          pt: 2.5,
          borderTop: tokens.borderLineSubtle,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Skeleton variant='rounded' width='55%' height={18} />
      </Box>
    </Card>
  );
}
