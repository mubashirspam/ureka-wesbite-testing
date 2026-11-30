import { cn } from "@/lib/cn";

/**
 * Wavy sticker label ("PORTFOLIO", "PRICING", ...). Pops in (scale 0 -> 1)
 * when scrolled into view; position (absolute/static), rotation and colour
 * come from `className`.
 */
export default function SectionLabel({
  children,
  className,
  white,
}: {
  children: React.ReactNode;
  className?: string;
  white?: boolean;
}) {
  return (
    <div
      data-reveal
      className={cn(
        "z-2 flex scale-0 items-center justify-center px-10 py-[22px] text-b1 transition-[scale] duration-700 ease-out-cubic [clip-path:url(#clip-sticker)] inview:scale-100 max-mobl:px-[30px] max-mobl:py-[15px]",
        className,
      )}
    >
      <p
        className={cn(
          "font-heading text-b1 font-normal tracking-l uppercase",
          white ? "text-n1" : "text-n2",
        )}
      >
        {children}
      </p>
    </div>
  );
}
