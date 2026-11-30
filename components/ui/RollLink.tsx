import Link from "next/link";
import { cn } from "@/lib/cn";

/** Nav-style link: text rolls up and turns orange on hover. */
export default function RollLink({
  href,
  children,
  className,
  current,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  current?: boolean;
}) {
  const base = cn(
    "font-heading text-b1 leading-xl font-normal uppercase no-underline transition-[translate,color] duration-500 ease-out-quad group-hover:-translate-y-full group-hover:text-c2",
    current ? "text-c2" : "text-n4",
  );
  return (
    <div
      className={cn(
        "group relative flex items-center justify-center overflow-hidden",
        className,
      )}
    >
      <Link
        href={href}
        aria-current={current ? "page" : undefined}
        className={base}
      >
        {children}
      </Link>
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className={cn(base, "absolute -bottom-full")}
      >
        {children}
      </Link>
    </div>
  );
}
