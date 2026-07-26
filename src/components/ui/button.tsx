import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "dark" | "ghost" | "ghost-dark" | "on-yellow";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-medium rounded-[12px] " +
  "transition-all duration-200 ease-out cursor-pointer select-none " +
  "active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none " +
  "min-h-[44px]";

const variants: Record<Variant, string> = {
  // Yellow surface, ink text — THE primary CTA (never white text on yellow)
  primary:
    "bg-yellow text-ink hover:bg-yellow-deep hover:scale-[1.02] hover:shadow-lift",
  // Ink surface, white text
  dark: "bg-ink text-white hover:bg-ink-soft hover:scale-[1.02] hover:shadow-lift",
  // Transparent with ink border, for light surfaces
  ghost:
    "bg-transparent text-ink border border-stone-300 hover:border-ink hover:scale-[1.02]",
  // Transparent with light border, for ink surfaces
  "ghost-dark":
    "bg-transparent text-white border border-white/25 hover:border-white/70 hover:scale-[1.02]",
  // Ink surface for use ON yellow backgrounds
  "on-yellow":
    "bg-ink text-white hover:bg-ink-soft hover:scale-[1.02] hover:shadow-lift",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-base",
};

type ButtonProps = {
  variant?: Variant;
  size?: Size;
  href?: string;
  children: ReactNode;
  className?: string;
  /** Fires for both link and button renderings (e.g. analytics events). */
  onClick?: () => void;
} & Omit<ComponentPropsWithoutRef<"button">, "className" | "children" | "onClick">;

export function Button({
  variant = "primary",
  size = "md",
  href,
  children,
  className,
  onClick,
  ...rest
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
