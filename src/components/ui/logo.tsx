import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * The VAKIN wordmark with the yellow period (brief §4.6.2).
 * Space Grotesk 700 + a 0.14em rounded yellow square.
 */
export function Logo({
  onDark,
  size = "md",
  asLink = true,
  className,
}: {
  onDark?: boolean;
  size?: "md" | "lg";
  asLink?: boolean;
  className?: string;
}) {
  const mark = (
    <span
      className={cn(
        "font-display inline-flex items-baseline font-bold tracking-tight",
        size === "md" ? "text-xl" : "text-3xl",
        onDark ? "text-white" : "text-ink",
        className,
      )}
    >
      VAKIN
      <span
        aria-hidden
        className={cn(
          "ml-[0.08em] inline-block rounded-[0.045em] bg-yellow",
          "size-[0.16em] translate-y-[-0.02em]",
        )}
        style={{ width: "0.16em", height: "0.16em" }}
      />
    </span>
  );

  if (!asLink) return mark;
  return (
    <Link href="/" aria-label="VAKIN home" className="inline-flex">
      {mark}
    </Link>
  );
}
