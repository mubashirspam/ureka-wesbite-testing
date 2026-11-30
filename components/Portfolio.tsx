import Link from "next/link";
import { cn } from "@/lib/cn";
import { img } from "@/lib/img";
import Button from "./ui/Button";
import Split from "./ui/Split";
import SectionLabel from "./ui/SectionLabel";

const projects = [
  {
    n: "01",
    title: "E-commerce Website Development",
    excerpt: "Built a high-converting online store secure payment integration.",
    href: "/projects/e-commerce-website-development",
    image: "rectangle-161124846-6-a3a7a.webp",
    obj1: "group-57-de7b0.svg",
    obj2: "group-58-d6dce.svg",
    bg: "bg-c4",
    tab: "",
    sticky: "",
    fade: true,
  },
  {
    n: "02",
    title: "Corporate Branding Project",
    excerpt: "Created a complete brand identity including logo color system.",
    href: "/projects/corporate-branding-project",
    image: "rectangle-161124846-5-e6a36.webp",
    obj1: "group-62-7fd28.svg",
    obj2: "group-61-036c0.svg",
    bg: "bg-c8",
    tab: "ml-[25%]",
    sticky: "z-2",
  },
  {
    n: "03",
    title: "Social Media Marketing Campaign",
    excerpt: "Managed content strategy and ads across Facebook Instagram.",
    href: "/projects/social-media-marketing-campaign",
    image: "rectangle-161124846-3-a0931.webp",
    obj1: "group-64-3b939.svg",
    obj2: "group-63-fa64a.svg",
    bg: "bg-c2",
    tab: "ml-[50%]",
    sticky: "z-4",
  },
  {
    n: "04",
    title: "SEO Optimization Campaign",
    excerpt: "Improved search rankings and organic traffic business.",
    href: "/projects/seo-optimization-campaign",
    image: "rectangle-161124846-4-0e77d.webp",
    obj1: "group-66-25bfa.svg",
    obj2: "group-65-18d6b.svg",
    bg: "bg-c6",
    tab: "ml-[75%]",
    sticky: "z-5",
  },
];

export default function Portfolio() {
  return (
    <section className="bg-n4 bg-[url('/images/mask-group-11-9ec09.svg')] bg-cover bg-fixed bg-center bg-no-repeat px-p2 pt-p11 pb-p7">
      <div className="mx-auto w-full max-w-[1232px]">
        <div className="relative flex flex-col gap-g11">
          <div className="absolute top-0 left-0 flex rotate-[-25deg] flex-row items-start gap-5 max-tab:hidden max-mob:top-[3%]">
            <p className="font-label text-b2 font-medium text-n1 max-mob:text-b1">Our Project</p>
            <img
              src={img("vector-91-333e3.svg")}
              alt=""
              className="mt-[14px] -ml-[3px] animate-wiggle max-tab:max-w-[45px] max-mob:ml-[5px] max-mob:w-[30px]"
            />
          </div>

          <div className="static mx-auto flex flex-col items-center gap-g5 text-center">
            <SectionLabel white className="absolute -top-[46px] ml-[100px] rotate-[-11deg] bg-c2 max-mobl:static max-mobl:ml-0 max-mobl:rotate-none">
              Portfolio
            </SectionLabel>
            <h2 data-reveal className="group/split text-n1">
              <Split text="Our Work" />
            </h2>
          </div>

          <div className="flex flex-col gap-g12">
            {projects.map((p) => (
              <div
                key={p.n}
                data-reveal={p.fade ? "" : undefined}
                className={cn(
                  "sticky top-[60px] w-full max-tab:static",
                  p.sticky,
                  p.fade && "opacity-0 transition-opacity duration-[1500ms] ease-out-quad inview:opacity-100",
                )}
              >
                <div className="flex w-full flex-col items-start">
                  <div
                    className={cn(
                      "-mb-px ml-[-.1px] flex h-[60px] w-1/4 max-w-[310px] items-center justify-center [clip-path:url(#clip-project-tab)] max-tab:ml-0 max-tab:h-[55px] max-tab:w-[250px] max-mobl:h-[50px] max-mobl:w-[220px] max-mob:h-[45px] max-mob:w-[200px]",
                      p.bg,
                      p.tab,
                    )}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <img src={img("layer-2-7-81699.svg")} alt="" />
                      <p className="text-n1">{p.n} Project</p>
                    </div>
                  </div>

                  <div
                    className={cn(
                      "flex w-full justify-between gap-g11 bg-[url('/images/perspective-grid-8a4b0.svg')] bg-cover bg-center bg-no-repeat px-p5 py-p3 max-tab:flex-col",
                      p.bg,
                    )}
                  >
                    <div className="flex max-w-[330px] flex-col items-start justify-between gap-g9 max-tab:max-w-none">
                      <div className="flex flex-col gap-g2">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-2 min-w-2 bg-n1" />
                          <p className="font-body text-b2 font-medium text-n1">July 23, 2026</p>
                        </div>
                        <div className="flex flex-col items-start gap-2">
                          <p className="font-heading text-h4 leading-2xl font-normal tracking-m text-n1 uppercase">
                            {p.title}
                          </p>
                          <p className="font-body text-b4 font-normal text-n1">{p.excerpt}</p>
                        </div>
                      </div>
                      <Button href={p.href} variant="link">
                        View Project
                      </Button>
                    </div>

                    <Link href={p.href} className="relative inline-block w-[60%] max-w-[665px] max-tab:w-full max-tab:max-w-none">
                      <div className="h-[510px] w-full overflow-hidden border-[10px] border-n1 max-tab:h-auto">
                        <img
                          src={img(p.image)}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover transition-all duration-300 ease-in-out hover:scale-110 max-tab:h-auto"
                        />
                      </div>
                      <img
                        src={img(p.obj1)}
                        alt=""
                        className="absolute bottom-10 -left-[60px] animate-pulse-scale w-1/4 max-w-[165px] min-w-[100px] max-tab:-left-5 max-tab:min-w-[50px]"
                      />
                      <img
                        src={img(p.obj2)}
                        alt=""
                        style={{ animationDelay: "-0.9s" }}
                        className="absolute -top-2 -right-2 w-1/4 animate-pulse-scale max-w-[164px] min-w-[100px] max-mobl:min-w-[50px]"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
