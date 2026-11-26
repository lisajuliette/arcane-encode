import { cn } from "@/lib/cn";

type AsciiPortraitProps = {
  art: string;
  name: string;
  className?: string;
};

/** Trim blank edges so the glyph block can be centered in its frame. */
function cropAscii(art: string): { lines: string[]; cols: number; rows: number } {
  const raw = art.replace(/\r/g, "").replace(/\s+$/u, "").split("\n");

  let top = 0;
  while (top < raw.length && !raw[top].trim()) top += 1;
  let bottom = raw.length - 1;
  while (bottom >= top && !raw[bottom].trim()) bottom -= 1;

  const sliced = raw.slice(top, bottom + 1);
  if (sliced.length === 0) {
    return { lines: [""], cols: 1, rows: 1 };
  }

  let left = Infinity;
  let right = 0;
  for (const line of sliced) {
    if (!line.trim()) continue;
    const start = line.search(/\S/);
    const end = line.replace(/\s+$/u, "").length;
    left = Math.min(left, start === -1 ? 0 : start);
    right = Math.max(right, end);
  }
  if (!Number.isFinite(left)) left = 0;

  const lines = sliced.map((line) => line.slice(left, right).padEnd(right - left, " "));
  return {
    lines,
    cols: Math.max(1, right - left),
    rows: Math.max(1, lines.length),
  };
}

/**
 * Renders ASCII art as an SVG so it scales to any frame size without
 * wrapping, clipping unevenly, or changing glyph proportions.
 * Content is cropped to its ink bounds and centered in the frame.
 */
export function AsciiPortrait({ art, name, className }: AsciiPortraitProps) {
  const { lines, cols, rows } = cropAscii(art);

  // Monospace metrics in viewBox units (char cell ≈ 0.6em wide × 1em tall)
  const charW = 6;
  const charH = 10;
  const vbW = cols * charW;
  const vbH = rows * charH;
  const fontSize = charH * 0.92;

  return (
    <svg
      viewBox={`0 0 ${vbW} ${vbH}`}
      className={cn("h-full w-full text-glyph", className)}
      role="img"
      aria-label={`Portrait of ${name}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <text
        fill="currentColor"
        fontFamily="var(--font-geist-mono), ui-monospace, monospace"
        fontSize={fontSize}
        xmlSpace="preserve"
        textAnchor="middle"
      >
        {lines.map((line, i) => (
          <tspan key={i} x={vbW / 2} y={(i + 0.85) * charH}>
            {line}
          </tspan>
        ))}
      </text>
    </svg>
  );
}
