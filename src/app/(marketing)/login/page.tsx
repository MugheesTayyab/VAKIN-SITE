import type { Metadata } from "next";
import { LoginForm } from "@/components/sections/auth-forms";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log into your VAKIN account.",
  alternates: { canonical: "/login" },
  robots: { index: false },
};

export default function LoginPage() {
  return <LoginForm />;
}
