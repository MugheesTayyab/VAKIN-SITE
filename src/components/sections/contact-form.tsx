"use client";

import { useState, type FormEvent } from "react";
import { track } from "@vercel/analytics";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea, FieldError } from "@/components/ui/form";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("loading");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Something broke. Try again.");
      setStatus("success");
      try {
        track("contact_submit");
      } catch {}
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something broke. Try again.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex items-start gap-4 rounded-[16px] bg-yellow-tint p-8"
      >
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-yellow">
          <Check className="size-5 text-ink" strokeWidth={3} aria-hidden />
        </span>
        <div>
          <p className="text-heading">Got it. We reply within 24h.</p>
          <p className="mt-1 text-stone-600">
            Usually faster. Check your inbox, including spam, just in case.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate={false} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="cf-name">Name</Label>
          <Input id="cf-name" name="name" required minLength={2} placeholder="Your name" />
        </div>
        <div>
          <Label htmlFor="cf-email">Email</Label>
          <Input id="cf-email" name="email" type="email" required placeholder="you@company.com" />
        </div>
      </div>
      <div>
        <Label htmlFor="cf-company">Company (optional)</Label>
        <Input id="cf-company" name="company" placeholder="Where you're building" />
      </div>
      <div>
        <Label htmlFor="cf-budget">Monthly budget</Label>
        <Select id="cf-budget" name="budget" required defaultValue="unsure">
          <option value="<500">Under $500</option>
          <option value="500-1500">$500 – $1,500</option>
          <option value="1500-5000">$1,500 – $5,000</option>
          <option value="5000+">$5,000+</option>
          <option value="unsure">Not sure yet</option>
        </Select>
      </div>
      <div>
        <Label htmlFor="cf-message">What are we making loud?</Label>
        <Textarea
          id="cf-message"
          name="message"
          required
          minLength={10}
          placeholder="The product, the goal, the deadline: a few sentences is plenty."
        />
      </div>
      {/* Honeypot — hidden from real users */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px]"
      />
      <Button type="submit" size="lg" disabled={status === "loading"} className="w-full sm:w-auto">
        {status === "loading" ? "Sending…" : "Send it"}
      </Button>
      <FieldError>{status === "error" ? error : undefined}</FieldError>
      <p className="label-mono text-[11px] text-stone-400">
        WE REPLY WITHIN 24H, USUALLY FASTER.
      </p>
    </form>
  );
}
