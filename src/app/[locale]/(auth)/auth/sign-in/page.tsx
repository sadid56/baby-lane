import type { Metadata } from "next";
import { Suspense } from "react";
import { SignInForm } from "../_components/sign-in-form";
import { AuthFormSkeleton } from "../_components/auth-form-skeleton";

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "bn" ? "লগইন করুন | Baby Lane" : "Sign In | Baby Lane",
    description: locale === "bn"
      ? "আপনার Baby Lane একাউন্টে লগইন করে অর্ডার ও ডেলিভারি ট্র্যাক করুন।"
      : "Sign in to access your Baby Lane account, orders, and deliveries.",
  };
}

export default function SignInPage() {
  return (
    <Suspense fallback={<AuthFormSkeleton type='signin' />}>
      <SignInForm />
    </Suspense>
  );
}
