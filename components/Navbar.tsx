"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { img } from "@/lib/img";
import Button from "./ui/Button";
import RollLink from "./ui/RollLink";

const pageColumns: { label: string; href: string; current?: boolean }[][] = [
  [
    { label: "Homepage", href: "/", current: true },
    { label: "About Us", href: "/about-us" },
    { label: "Projects", href: "/project" },
    { label: "Project Details", href: "/projects/corporate-branding-project" },
    { label: "Services", href: "/services" },
    { label: "Service Details", href: "/services/social-media-marketing" },
  ],
  [
    { label: "Blogs", href: "/blogs" },
    { label: "Blog Details", href: "/blogs/better-ux-better-results" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
  [
    { label: "License", href: "/licenses" },
    { label: "Changelog", href: "/changelog" },
    { label: "Styleguide", href: "/style-guide" },
    { label: "404", href: "/404" },
  ],
];

const textRoll =
  "font-heading text-b1 leading-xl font-normal uppercase transition-[translate] duration-500 ease-out-quad group-hover/dd:-translate-y-full group-data-[open]/dd:-translate-y-full";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);

  return (
    <div role="banner" className="relative z-[9999] w-full px-p2 py-4">
      <div className="relative z-[5] mx-auto w-full max-w-[1232px] max-tab:static">
        <div className="flex items-center justify-between gap-4 max-tab:gap-6">
          <Link
            href="/"
            aria-current="page"
            className="relative w-full max-w-[120px] max-tab:max-w-[120px] max-mob:max-w-[104px] max-mob:min-w-[104px]"
          >
            <img src={img("ureka-logo.png")} alt="Ureka" width={900} height={264} className="w-full" />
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
                    <RollLink href="/" current>
                      Home
                    </RollLink>
                    <RollLink href="/about-us">About Us</RollLink>

                    {/* All Pages dropdown */}
                    <div
                      data-open={ddOpen ? "" : undefined}
                      onMouseEnter={() => setDdOpen(true)}
                      onMouseLeave={() => setDdOpen(false)}
                      className="group/dd relative z-[900] inline-block text-left max-tab:w-full"
                    >
                      <button
                        type="button"
                        aria-expanded={ddOpen}
                        onClick={() => setDdOpen((v) => !v)}
                        className="flex cursor-pointer items-center justify-center gap-[10px] bg-transparent py-3 select-none max-tab:w-full max-tab:justify-between max-tab:py-0"
                      >
                        <div className="relative overflow-hidden">
                          <div className={cn(textRoll, "text-n4")}>All Pages</div>
                          <div className={cn(textRoll, "absolute text-c2")}>All Pages</div>
                        </div>
                        <div className="relative flex items-center justify-center">
                          <img
                            src={img("plus-bd866.svg")}
                            alt=""
                            className="-mt-1 transition-[opacity,transform] duration-500 group-hover/dd:opacity-0 group-hover/dd:[transform:rotateX(180deg)] group-data-[open]/dd:opacity-0 group-data-[open]/dd:[transform:rotateX(180deg)]"
                          />
                          <img
                            src={img("chevron-down-1-f0cd7.svg")}
                            alt=""
                            className="absolute -mt-1 opacity-0 transition-[opacity,transform] duration-500 group-hover/dd:opacity-100 group-hover/dd:[transform:rotateX(180deg)] group-data-[open]/dd:opacity-100 group-data-[open]/dd:[transform:rotateX(180deg)]"
                          />
                        </div>
                      </button>

                      <nav className="absolute hidden min-w-full bg-transparent pt-4 group-data-[open]/dd:block max-tab:static">
                        <div className="flex w-[655px] -ml-[229px] gap-8 overflow-hidden border border-n4 bg-n1 p-10 shadow-[0_4px_20px_#00000040] max-tab:ml-0 max-tab:w-full max-tab:p-[30px] max-mobl:h-[400px] max-mobl:flex-col max-mobl:overflow-auto max-mobl:p-5 max-mob:p-4">
                          <div className="flex w-full gap-12 max-tab:flex-row max-tab:gap-8 max-mobl:flex-col-reverse max-mob:gap-6">
                            <div className="flex w-full items-start justify-start gap-[60px] max-tab:grid max-tab:grid-cols-2 max-tab:gap-g5 max-mob:grid-cols-1 max-mob:gap-3">
                              {pageColumns.map((col, i) => (
                                <div key={i} className="flex flex-col items-start gap-3">
                                  {col.map((l) => (
                                    <Link
                                      key={l.label}
                                      href={l.href}
                                      aria-current={l.current ? "page" : undefined}
                                      className={cn(
                                        "font-heading text-b1 leading-xl font-normal uppercase no-underline transition-all duration-300 ease-in-out hover:text-c2",
                                        l.current ? "text-c2" : "text-n4",
                                      )}
                                    >
                                      {l.label}
                                    </Link>
                                  ))}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </nav>
                    </div>

                    <RollLink href="/services">Services</RollLink>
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
