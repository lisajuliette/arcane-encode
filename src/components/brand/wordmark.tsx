import { cn } from "@/lib/cn";

type WordmarkProps = {
  href?: string;
  size?: "md" | "sm";
  className?: string;
};

export function Wordmark({
  href = "#top",
  className,
}: WordmarkProps) {
  return (
    <a
      href={href}
      aria-label="Arcane Encode, home"
      className={cn(
        "font-display flex items-center gap-3 tracking-[-0.02em] text-ink max-lg:gap-2",
        className,
      )}
    >
      {/* SVG mark is dark-on-light; invert to ink on the black surface. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/AE.svg"
        alt=""
        aria-hidden
        width={47}
        height={26}
        className="h-[26px] w-auto max-lg:h-[22px] brightness-0 invert"
      />
      <span className="text-[20px] max-lg:text-[18px]">arcane encode</span>
    </a>
  );
}
