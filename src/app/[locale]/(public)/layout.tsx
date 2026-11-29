import { Box } from "@/components/ui/box";
import { tokens } from "@/theme/theme";
import { Navbar } from "@/components/layouts/navbar/navbar";
import { Footer } from "@/components/layouts/Footer";
import { FloatingAiChat } from "@/components/common/FloatingAiChat";
import { MobileBottomNav } from "@/components/layouts/MobileBottomNav";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <Box variant="stack"
      sx={{ minHeight: "100vh",
        bgcolor: tokens.bgCanvas }}
    >
      <Navbar />
      <Box
        component='main'
        sx={{
          flex: 1,
          pb: { xs: 10, md: 10, lg: 0 },
        }}
      >
        {children}
      </Box>
      <Footer />
      <FloatingAiChat />
      <MobileBottomNav />
    </Box>
  );
}
