"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { img } from "@/lib/img";
import Button from "./ui/Button";
import RollLink from "./ui/RollLink";

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/project" },
  { label: "Blogs", href: "/blogs" },
];

export function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/project")
    return pathname === "/project" || pathname.startsWith("/projects/");
  return pathname === href || pathname.startsWith(href + "/");
}

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // close the mobile menu after navigating
  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <div role="banner" className="relative z-[9999] w-full px-p2 py-4">
      <div className="relative z-[5] mx-auto w-full max-w-[1232px] max-tab:static">
        <div className="flex items-center justify-between gap-4 max-tab:gap-6">
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className="relative w-full max-w-[120px] max-tab:max-w-[120px] max-mob:max-w-[104px] max-mob:min-w-[104px]"
          >
            <img
              src={img("ureka-logo.png")}
              alt="Ureka"
              width={900}
              height={264}
              className="w-full"
            />
          </Link>

          <div className="flex w-full max-w-[910px] items-center justify-between gap-9 max-tab:justify-end">
            {/* Menu (inline on desktop, dropdown overlay on tablet & below) */}
            <nav
              role="navigation"
              data-open={menuOpen ? "" : undefined}
              className={cn(
                "flex w-full items-center justify-end",
                "max-tab:invisible max-tab:absolute max-tab:top-full max-tab:right-0 max-tab:left-0 max-tab:z-[999] max-tab:block max-tab:-translate-y-4 max-tab:px-[30px] max-tab:pt-[10px] max-tab:opacity-0 max-tab:transition-[opacity,translate,visibility] max-tab:duration-400 max-mobl:px-5",
                "max-tab:open:visible max-tab:open:translate-y-0 max-tab:open:opacity-100",
              )}
            >
              <div className="flex w-full justify-end max-tab:flex-col max-tab:gap-6 max-tab:border max-tab:border-n4 max-tab:bg-n1 max-tab:p-[30px] max-tab:shadow-[0_0_20px_#0000001a] max-mobl:p-5 max-mob:gap-4">
                <div className="flex w-auto justify-end max-tab:w-full max-tab:flex-col max-tab:items-start max-tab:gap-g5">
                  <div className="flex items-center justify-center gap-9 border border-n4 bg-n1 px-6 max-tab:w-full max-tab:flex-col max-tab:items-start max-tab:gap-[14px] max-tab:border-none max-tab:bg-transparent max-tab:p-0">
                    {navLinks.map((l) => (
                      <RollLink
                        key={l.href}
                        href={l.href}
                        current={isActive(pathname, l.href)}
                      >
                        {l.label}
                      </RollLink>
                    ))}
                  </div>

                  <div className="relative flex flex-row items-center gap-4 max-tab:pl-0 max-mobl:flex-wrap">
                    <Button href="/contact" variant="nav">
                      let’s talk
                    </Button>
                  </div>
                </div>
              </div>
            </nav>

            {/* Hamburger */}
            <button
              type="button"
              aria-label="menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="relative hidden w-[30px] cursor-pointer bg-transparent max-tab:block max-tab:min-w-[30px]"
            >
              <img src={img("menu-01-bd85e.svg")} alt="" className="w-full" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
