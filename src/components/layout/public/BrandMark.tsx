import { cn } from "@/lib/utils";

/**
 * CityFix brand mark: navy rounded tile, white location pin, teal centre dot.
 * `currentColor` drives the tile so it can sit on light or dark surfaces.
 */
export default function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      aria-hidden="true"
      focusable="false"
      className={cn("size-9 shrink-0", className)}
    >
      <rect width="36" height="36" rx="8" fill="currentColor" />
      <g transform="translate(6 6)">
        <path
          d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="10" r="3" fill="var(--brand-teal)" />
      </g>
    </svg>
  );
}
