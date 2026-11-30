import Link from "next/link";
import { cn } from "@/lib/cn";
import { img } from "@/lib/img";
import RollLink from "./ui/RollLink";

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    bg: "bg-c5",
    text: "text-n4",
  },
  { label: "Twitter", href: "https://x.com/", bg: "bg-c2", text: "text-n1" },
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    bg: "bg-c3",
    text: "text-n4",
  },
];

const socialText =
  "font-heading text-b1 font-normal tracking-l uppercase no-underline transition-[translate] duration-500 ease-out-quad group-hover:-translate-y-full";

export default function Footer() {
  return (
    <footer className="px-p2 py-p7">
      <div className="mx-auto w-full max-w-[1232px]">
        <div className="flex flex-col items-start max-tab:gap-g12">
          <div className="flex w-full items-start justify-between gap-g9 max-tab:flex-col">
            <Link
              href="/"
              aria-current="page"
              className="inline-block w-1/3 max-w-[400px] max-tab:w-full max-tab:max-w-[250px]"
            >
              <img
                src={img("ureka-logo.png")}
                alt="Ureka"
                width={900}
                height={264}
                className="w-full"
              />
              <p className="mt-3 font-body text-b2 tracking-[0.3em] text-n3 lowercase max-mob:text-b1">
                your own marketing team
              </p>
            </Link>

            <div className="flex w-full max-w-[650px] flex-col gap-g11">
              <div className="flex gap-g13 max-mob:grid max-mob:grid-cols-2 max-mob:gap-g5">
                <div className="flex flex-col gap-g5">
                  <p className="text-b4 font-medium text-n3">Quick Links</p>
                  <div className="flex flex-col items-start gap-g2">
                    <RollLink href="/">Home</RollLink>
                    <RollLink href="/about-us">About Us</RollLink>
                    <RollLink href="/project">Our Projects</RollLink>
                    <RollLink href="/privacy">Privacy Policy</RollLink>
                    <RollLink href="/terms">Terms</RollLink>
                  </div>
                </div>
                <div className="flex flex-col gap-g5">
                  <p className="text-b4 font-medium text-n3">Contact Info</p>
                  <div className="flex flex-col items-start gap-g2">
                    <RollLink href="tel:+1(212)555-7890">
                      +1 (212) 555-7890
                    </RollLink>
                    <a
                      href="https://maps.google.com/"
                      target="_blank"
                      rel="noreferrer"
                      className="max-w-[260px] font-heading text-b1 font-normal text-n4 uppercase no-underline transition-all duration-300 ease-in-out hover:text-c2"
                    >
                      1234 Madison Ave, New York, NY 10010, USA
                    </a>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-[10px] max-mobl:flex max-mobl:flex-row max-mob:flex-wrap max-mob:items-start">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className={cn(
                      "group relative flex items-center justify-center overflow-hidden px-[30px] py-4 no-underline max-mobl:w-full max-mob:max-w-[160px]",
                      s.bg,
                    )}
                  >
                    <div className="relative flex items-center justify-center overflow-hidden">
                      <p className={cn(socialText, s.text)}>{s.label}</p>
                      <p
                        className={cn(
                          socialText,
                          s.text,
                          "absolute -bottom-full",
                        )}
                      >
                        {s.label}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <p className="-mt-[25px] w-[38%] font-heading text-b1 font-normal tracking-l text-n4 uppercase no-underline max-tab:mt-auto max-tab:w-auto">
            © 2026 Ureka. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
