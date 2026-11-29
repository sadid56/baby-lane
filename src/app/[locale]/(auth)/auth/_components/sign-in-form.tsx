"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/routing";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Box } from "@/components/ui/box";
import { Typography } from "@/components/ui/typography";
import MailOutlinedIcon from "@mui/icons-material/MailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VisibilityOutlined from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlined from "@mui/icons-material/VisibilityOffOutlined";

import { IconButton } from "@/components/ui/icon-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { useToast } from "@/context/toast-context";
import { signInAction } from "@/server/actions/auth.action";
import { supabase } from "@/lib/supabase";
import { tokens } from "@/theme/theme";
import { USER_ROLE } from "@/constant/roles";
import { SocialAuth } from "./social-auth";

const formSchema = z.object({
  email: z.email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type FormValues = z.infer<typeof formSchema>;

export function SignInForm() {
  const t = useTranslations("auth");
  const toast = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [isSocialLoading, setIsSocialLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const next = searchParams.get("next") || "/";
  const isAnyLoading = isLoading || isSocialLoading;

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    try {
      const res = await signInAction(values);
      if (!res.success) {
        toast.error(res.error || "Failed to sign in");
        setIsLoading(false);
        return;
      }

      if (res.data?.session?.access_token) {
        await supabase.auth
          .setSession({
            access_token: res.data.session.access_token,
            refresh_token: res.data.session.refresh_token || "",
          })
          .catch(() => null);
      }

      toast.success("Signed in successfully");
      const defaultDest = res.data?.role === USER_ROLE.ADMIN ? "/admin" : "/";
      const target = next && next !== "/" ? next : defaultDest;
      router.push(target);
      router.refresh();
    } catch (err: unknown) {
      toast.error((err as { message?: string })?.message || "An error occurred");
      setIsLoading(false);
    }
  }

  return (
    <Card sx={{ width: "100%" }}>
      <Box sx={{ mb: { xs: 2.25, sm: 3.5 }, textAlign: "center" }}>
        <Typography component='h1' preset='authTitle'>
          {t("signInTitle")}
        </Typography>
        <Typography preset='authSubtitle' sx={{ mt: 0.75 }}>
          {t("signInSubtitle")}
        </Typography>
      </Box>

      <SocialAuth mode='signin' next={next} disabled={isLoading} onLoadingChange={setIsSocialLoading} dividerLabel={t("or")} />

      <Form {...form}>
        <Box variant="stack" component='form' onSubmit={form.handleSubmit(onSubmit)} sx={{ gap: 2 }}>
          <FormField
            control={form.control}
            name='email'
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    type='email'
                    label={t("email")}
                    placeholder={t("emailPlaceholder")}
                    fullWidth
                    disabled={isAnyLoading}
                    startIcon={<MailOutlinedIcon sx={{ fontSize: 18, color: tokens.textMuted }} />}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='password'
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    type={showPassword ? "text" : "password"}
                    label={t("password")}
                    placeholder={t("passwordPlaceholder")}
                    fullWidth
                    disabled={isAnyLoading}
                    startIcon={<LockOutlinedIcon sx={{ fontSize: 18, color: tokens.textMuted }} />}
                    endIcon={
                      <IconButton
                        size='small'
                        onClick={() => setShowPassword((prev) => !prev)}
                        edge='end'
                        disabled={isAnyLoading}
                        sx={{ color: tokens.textMuted, "&:hover": { color: tokens.textPrimary } }}
                      >
                        {showPassword ? <VisibilityOffOutlined sx={{ fontSize: 18 }} /> : <VisibilityOutlined sx={{ fontSize: 18 }} />}
                      </IconButton>
                    }
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type='submit' variant='primary' fullWidth loading={isLoading} disabled={isAnyLoading} size='large'>
            {t("signIn")}
          </Button>
        </Box>
      </Form>

      <Box variant="center"
        sx={{ mt: 3,
          pt: 2.5,
          borderTop: tokens.borderLineSubtle,
          gap: 0.6,
          fontSize: 13.5,
          color: tokens.textSecondary }}
      >
        <Box component='span'>{t("dontHaveAccount")}</Box>
        <Box
          component={Link}
          href='/auth/sign-up'
          sx={{
            color: tokens.primary,
            fontWeight: 700,
            textDecoration: "none",
            "&:hover": { color: tokens.primaryHover, textDecoration: "underline" },
          }}
        >
          {t("createAccount")}
        </Box>
      </Box>
    </Card>
  );
}
