import type { Metadata } from "next";
import { Suspense } from "react";
import { SignUpForm } from "../_components/sign-up-form";
import { AuthFormSkeleton } from "../_components/auth-form-skeleton";

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "bn" ? "অ্যাকাউন্ট তৈরি করুন | Baby Lane" : "Create Account | Baby Lane",
    description: locale === "bn"
      ? "Baby Lane-এ অ্যাকাউন্ট তৈরি করে সহজেই অর্ডার ও ডেলিভারি ট্র্যাক করুন।"
      : "Join Baby Lane to manage your orders, wishlist, and track deliveries.",
  };
}

export default function SignUpPage() {
  return (
    <Suspense fallback={<AuthFormSkeleton type='signup' />}>
      <SignUpForm />
    </Suspense>
  );
}
