"use client";

import { useState, type FormEvent } from "react";
import { track } from "@vercel/analytics";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error";

/**
 * Inline waitlist capture (brief §6.8): one email field, zod-validated
 * server-side, honeypot included. Success confirms inline — no redirects.
 */
export function WaitlistForm({ className }: { className?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("loading");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          company: data.get("company"), // honeypot
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Something broke.");
      setStatus("success");
      try {
        track("waitlist_submit");
      } catch {}
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something broke. Try again.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className={cn(
          "flex min-h-[52px] items-center gap-3 rounded-[12px] bg-yellow-tint px-5 py-3",
          className,
        )}
      >
        <span className="flex size-6 items-center justify-center rounded-full bg-yellow">
          <Check className="size-4 text-ink" strokeWidth={3} aria-hidden />
        </span>
        <p className="font-medium text-ink">
          You're on the list. First drop lands soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={cn("w-full max-w-md", className)}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="waitlist-email" className="sr-only">
          Email address
        </label>
        <input
          id="waitlist-email"
          name="email"
          type="email"
          required
          placeholder="you@wherever.com"
          className={cn(
            "min-h-[44px] flex-1 rounded-[12px] border border-stone-300 bg-paper px-4 py-3",
            "placeholder:text-stone-400 transition-colors duration-200",
            "hover:border-stone-400 focus:border-ink focus:outline-none",
          )}
        />
        {/* Honeypot — hidden from real users */}
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute left-[-9999px]"
        />
        <Button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Joining…" : "Join the waitlist"}
        </Button>
      </div>
      <p className="label-mono mt-3 text-[11px] text-stone-400">
        FREE FOREVER · UNSUBSCRIBE ANYTIME
      </p>
      {status === "error" && (
        <p role="alert" className="mt-2 flex items-center gap-1.5 text-sm text-[#DC2626]">
          <span aria-hidden className="inline-block size-1.5 rounded-full bg-[#DC2626]" />
          {message}
        </p>
      )}
    </form>
  );
}
