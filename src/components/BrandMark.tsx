import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
  showWordmark?: boolean;
  inverted?: boolean;
}

export function BrandMark({
  className,
  showWordmark = true,
  inverted = false,
}: BrandMarkProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="25"
          height="25"
          stroke={inverted ? "#FFFFFF" : "#000000"}
          strokeWidth="3"
        />
        <rect x="6" y="6" width="8" height="8" fill="#FF4D00" />
        <rect
          x="14"
          y="14"
          width="8"
          height="8"
          fill={inverted ? "#FFFFFF" : "#000000"}
        />
      </svg>
      {showWordmark && (
        <span
          className={cn(
            "font-display text-lg tracking-[-0.04em] uppercase",
            inverted ? "text-white" : "text-black"
          )}
        >
          LOSTLINK
        </span>
      )}
    </span>
  );
}
