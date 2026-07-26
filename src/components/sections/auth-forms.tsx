"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { setFakeUser } from "@/lib/fake-auth";
import { cn } from "@/lib/utils";

/**
 * Demo auth forms styled to the reference layout (minimal underline
 * fields, dark primary, social secondary, switch link) in VAKIN's
 * paper/ink/yellow system. Fake by design: see src/lib/fake-auth.ts.
 */

const fieldClass =
  "w-full border-b border-stone-300 bg-transparent py-3 text-base text-ink " +
  "outline-none transition-colors duration-200 placeholder:text-stone-400 " +
  "focus:border-ink";

function AuthShell({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-paper px-6 pb-16 pt-28">
      <div aria-hidden className="bg-grid-paper absolute inset-0" />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[12%] top-[18%] size-[280px] rounded-full bg-yellow/15 blur-[90px]"
      />
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[400px] rounded-[24px] border border-stone-200 bg-white/75 p-8 shadow-lift backdrop-blur-xl md:p-10"
      >
        {children}
      </motion.div>
    </div>
  );
}

function DemoNote({ shown }: { shown: boolean }) {
  if (!shown) return null;
  return (
    <p className="mt-3 rounded-[10px] bg-yellow-tint px-3 py-2 text-xs text-stone-600">
      Demo mode: any details work, nothing is stored beyond this browser.
    </p>
  );
}

function SuccessState({ name }: { name: string }) {
  return (
    <div className="flex flex-col items-center py-10 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-yellow">
        <Check className="size-6 text-ink" strokeWidth={3} aria-hidden />
      </span>
      <p className="text-heading mt-5">Welcome{name ? `, ${name}` : ""}.</p>
      <p className="mt-1 text-sm text-stone-600">Taking you home.</p>
    </div>
  );
}

export function LoginForm() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [note, setNote] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status !== "idle") return;
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "");
    const name = email.split("@")[0] || "there";
    setStatus("loading");
    window.setTimeout(() => {
      setFakeUser({ name, email });
      setStatus("done");
      window.setTimeout(() => router.push("/"), 900);
    }, 700);
  }

  return (
    <AuthShell>
      {status === "done" ? (
        <SuccessState name="" />
      ) : (
        <>
          <Logo asLink={false} />
          <h1 className="text-display-md mt-6">
            Log into
            <br />
            your account
          </h1>

          <form onSubmit={onSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="login-email" className="label-mono text-[10px] text-stone-500">
                Email
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                required
                placeholder="you@company.com"
                className={fieldClass}
              />
            </div>
            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="login-password" className="label-mono text-[10px] text-stone-500">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setNote((v) => !v)}
                  className="cursor-pointer text-xs text-stone-500 underline decoration-yellow decoration-2 underline-offset-2 hover:text-ink"
                >
                  Forgot?
                </button>
              </div>
              <input
                id="login-password"
                name="password"
                type="password"
                required
                placeholder="Your password"
                className={fieldClass}
                autoComplete="current-password"
              />
              <DemoNote shown={note} />
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 text-sm text-stone-600">
              <input
                type="checkbox"
                name="remember"
                defaultChecked
                className="size-4 cursor-pointer accent-[#FFD100]"
              />
              Remember me
            </label>

            <Button type="submit" variant="dark" size="lg" className="w-full" disabled={status === "loading"}>
              {status === "loading" ? "Logging in…" : "Log in"}
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-stone-600">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="font-medium text-ink underline decoration-yellow decoration-2 underline-offset-2"
            >
              Sign up
            </Link>
          </p>
        </>
      )}
    </AuthShell>
  );
}

export function SignupForm() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [name, setName] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status !== "idle") return;
    const data = new FormData(e.currentTarget);
    const fullName = String(data.get("name") ?? "").trim() || "there";
    const email = String(data.get("email") ?? "");
    setName(fullName.split(" ")[0]);
    setStatus("loading");
    window.setTimeout(() => {
      setFakeUser({ name: fullName, email });
      setStatus("done");
      window.setTimeout(() => router.push("/"), 1100);
    }, 700);
  }

  return (
    <AuthShell>
      {status === "done" ? (
        <SuccessState name={name} />
      ) : (
        <>
          <Logo asLink={false} />
          <h1 className="text-display-md mt-6">
            Create
            <br />
            your account
          </h1>

          <form onSubmit={onSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="signup-name" className="label-mono text-[10px] text-stone-500">
                Your name
              </label>
              <input
                id="signup-name"
                name="name"
                type="text"
                required
                minLength={2}
                placeholder="Your name"
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="signup-email" className="label-mono text-[10px] text-stone-500">
                Email
              </label>
              <input
                id="signup-email"
                name="email"
                type="email"
                required
                placeholder="you@company.com"
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="signup-password" className="label-mono text-[10px] text-stone-500">
                Password
              </label>
              <input
                id="signup-password"
                name="password"
                type="password"
                required
                minLength={6}
                placeholder="At least 6 characters"
                className={fieldClass}
                autoComplete="new-password"
              />
            </div>

            <label className="flex cursor-pointer items-start gap-2.5 text-xs text-stone-500">
              <input
                type="checkbox"
                required
                className="mt-0.5 size-4 cursor-pointer accent-[#FFD100]"
              />
              <span>
                By signing up you agree to the{" "}
                <Link href="/terms" className={cn("underline decoration-yellow decoration-2 underline-offset-2")}>
                  terms of service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="underline decoration-yellow decoration-2 underline-offset-2">
                  privacy policy
                </Link>
                .
              </span>
            </label>

            <Button type="submit" variant="dark" size="lg" className="w-full" disabled={status === "loading"}>
              {status === "loading" ? "Creating…" : "Sign up"}
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-stone-600">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-ink underline decoration-yellow decoration-2 underline-offset-2"
            >
              Log in
            </Link>
          </p>
        </>
      )}
    </AuthShell>
  );
}
