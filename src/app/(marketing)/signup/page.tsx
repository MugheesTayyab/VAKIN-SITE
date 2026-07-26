import type { Metadata } from "next";
import { SignupForm } from "@/components/sections/auth-forms";

export const metadata: Metadata = {
  title: "Create your account",
  description: "Create your VAKIN account.",
  alternates: { canonical: "/signup" },
  robots: { index: false },
};

export default function SignupPage() {
  return <SignupForm />;
}
