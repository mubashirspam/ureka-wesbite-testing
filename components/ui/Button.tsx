import Link from "next/link";
import { cn } from "@/lib/cn";
import { img } from "@/lib/img";

type Variant = "base" | "nav" | "link" | "linkOrange" | "pricing" | "white";

const variantClass: Record<Variant, string> = {
  base: "bg-c2 px-[38px] py-6",
  nav: "bg-n4 px-6 py-4",
  link: "border-b-2 border-n1 bg-transparent pb-[10px]",
  linkOrange: "border-b-2 border-c2 bg-transparent pb-[10px]",
  pricing: "overflow-hidden rounded-[12px] bg-n4 px-[38px] py-6",
  white: "bg-n1 px-[38px] py-6",
};

const textColor: Record<Variant, string> = {
  base: "text-n1",
  nav: "text-n1",
  link: "text-n1",
  linkOrange: "text-c2",
  pricing: "text-n1",
  white: "text-n4",
};

const iconFile: Partial<Record<Variant, string>> = {
  base: "arrow-narrow-right-3-17c1b.svg",
  nav: "arrow-narrow-right-3-17c1b.svg",
  link: "arrow-narrow-right-3-17c1b.svg",
  linkOrange: "arrow-narrow-right-5-3bd49.svg",
  white: "arrow-narrow-right-6-d6c4d.svg",
};

const textBase =
  "font-heading text-b1 leading-xl font-normal tracking-[.05em] uppercase transition-[translate,scale] duration-500 ease-out-quad";

export default function Button({
  href,
  children,
  variant = "base",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const icon = iconFile[variant];
  return (
    <Link
      href={href}
      className={cn(
        "group flex max-w-full items-center justify-center gap-[10px] text-center no-underline",
        variantClass[variant],
        className,
      )}
    >
      <div className="relative -mb-[5px] overflow-hidden">
        <p
          className={cn(
            textBase,
            textColor[variant],
            "group-hover:-translate-y-full group-hover:scale-80",
          )}
        >
          {children}
        </p>
        <p
          className={cn(
            textBase,
            textColor[variant],
            "absolute scale-80 group-hover:-translate-y-full group-hover:scale-100",
          )}
        >
          {children}
        </p>
      </div>
      {icon && (
        <div className="relative flex items-center justify-center overflow-hidden">
          <img
            src={img(icon)}
            alt=""
            className="transition-[translate] duration-500 ease-out-quad group-hover:translate-x-6"
          />
          <img
            src={img(icon)}
            alt=""
            className="absolute -left-6 transition-[translate] duration-500 ease-out-quad group-hover:translate-x-6"
          />
        </div>
      )}
    </Link>
  );
}
