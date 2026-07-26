import { cn } from "@/lib/utils";

/**
 * Yellow marquee strip (brief §4.6.3). CSS-only: two copies of the row
 * translate -50% on loop; hover pauses; reduced-motion shows a static row
 * (see globals.css). Content duplicated with aria-hidden so screen
 * readers hear the phrase exactly once.
 */
export function Marquee({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  const row = (hidden: boolean) => (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center"
    >
      {items.map((item, i) => (
        <span
          key={i}
          className="label-mono flex items-center text-[13px] text-ink"
        >
          <span className="px-6">{item}</span>
          <span
            aria-hidden
            className="inline-block size-[6px] rounded-[2px] bg-ink"
          />
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={cn(
        "marquee-group overflow-hidden bg-yellow py-3.5",
        className,
      )}
      role="marquee"
      aria-label={items.join(", ")}
    >
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
