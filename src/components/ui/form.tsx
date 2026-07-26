import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef } from "react";

/** Form primitives: labeled, focus-visible, 44px+ touch targets. */

const fieldBase =
  "w-full rounded-[12px] border border-stone-300 bg-paper px-4 py-3 text-base text-ink " +
  "placeholder:text-stone-400 transition-colors duration-200 " +
  "hover:border-stone-400 focus:border-ink focus:outline-none " +
  "min-h-[44px]";

export function Label({
  className,
  ...props
}: ComponentPropsWithoutRef<"label">) {
  return (
    <label
      className={cn("label-mono mb-2 block text-stone-500", className)}
      {...props}
    />
  );
}

export function Input({
  className,
  ...props
}: ComponentPropsWithoutRef<"input">) {
  return <input className={cn(fieldBase, className)} {...props} />;
}

export function Textarea({
  className,
  ...props
}: ComponentPropsWithoutRef<"textarea">) {
  return (
    <textarea
      className={cn(fieldBase, "min-h-[120px] resize-y", className)}
      {...props}
    />
  );
}

export function Select({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<"select">) {
  return (
    <select className={cn(fieldBase, "cursor-pointer", className)} {...props}>
      {children}
    </select>
  );
}

export function FieldError({ children }: { children?: string }) {
  if (!children) return null;
  return (
    <p className="mt-2 flex items-center gap-1.5 text-sm text-[#DC2626]">
      <span aria-hidden className="inline-block size-1.5 rounded-full bg-[#DC2626]" />
      {children}
    </p>
  );
}
