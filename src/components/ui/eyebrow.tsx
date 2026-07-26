import { cn } from "@/lib/utils";

type EyebrowProps = {
  children: string;
  number?: string;
  onDark?: boolean;
  className?: string;
};

/** Section eyebrow: yellow dot + mono uppercase label (brief §4.6.5). */
export function Eyebrow({ children, number, onDark, className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "label-mono flex items-center gap-2",
        onDark ? "text-stone-400" : "text-stone-500",
        className,
      )}
    >
      <span
        aria-hidden
        className="inline-block size-[7px] rounded-[2px] bg-yellow"
      />
      {number ? `${number} · ${children}` : children}
    </p>
  );
}
