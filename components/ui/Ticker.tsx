import { cn } from "@/lib/cn";

/**
 * Infinite marquee. Renders `copies` identical tracks that all translate by
 * (-100% - gap) on a loop, exactly like the Webflow tickers.
 */
export default function Ticker({
  children,
  copies = 2,
  duration,
  gap,
  trackClassName,
}: {
  children: React.ReactNode;
  copies?: number;
  duration: number;
  gap: string;
  trackClassName?: string;
}) {
  return (
    <>
      {Array.from({ length: copies }).map((_, i) => (
        <div
          key={i}
          aria-hidden={i > 0 ? true : undefined}
          className={cn("flex animate-marquee", trackClassName)}
          style={
            {
              "--marquee-duration": `${duration}s`,
              "--marquee-gap": gap,
            } as React.CSSProperties
          }
        >
          {children}
        </div>
      ))}
    </>
  );
}
