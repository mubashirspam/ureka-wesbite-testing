import { cn } from "@/lib/cn";

/** Renders a CMS article body (trusted, bundled HTML) with Webflow rich-text defaults. */
export default function RichText({
  html,
  className,
}: {
  html: string;
  className?: string;
}) {
  return (
    <div
      className={cn("rich", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
