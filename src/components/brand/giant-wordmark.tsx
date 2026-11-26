import { cn } from "@/lib/cn";

type GiantWordmarkProps = {
  className?: string;
};

/**
 * Footer lock-up. SVG so the wordmark always fits the content width
 * without clipping on the x-axis at any viewport.
 */
export function GiantWordmark({ className }: GiantWordmarkProps) {
  return (
    <>
      {/* Desktop: single line, scales to container width */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1360 190"
        className={cn("hidden w-full text-ink lg:block", className)}
        preserveAspectRatio="xMinYMid meet"
      >
        <text
          x="0"
          y="148"
          fill="currentColor"
          fontFamily="var(--font-geist-sans), Helvetica Neue, Arial, sans-serif"
          fontSize="236"
          fontWeight="500"
          letterSpacing="-0.05em"
          textLength="1360"
          lengthAdjust="spacingAndGlyphs"
        >
          arcane encode
        </text>
      </svg>

      {/* Mobile: two lines, scales to container width */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 150"
        className={cn("w-full text-ink lg:hidden", className)}
        preserveAspectRatio="xMinYMid meet"
      >
        <text
          fill="currentColor"
          fontFamily="var(--font-geist-sans), Helvetica Neue, Arial, sans-serif"
          fontSize="76"
          fontWeight="500"
          letterSpacing="-0.05em"
        >
          <tspan x="0" y="64">
            arcane
          </tspan>
          <tspan x="0" y="132">
            encode
          </tspan>
        </text>
      </svg>
    </>
  );
}
