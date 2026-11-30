import Link from "next/link";
import { cn } from "@/lib/cn";
import { projects } from "@/lib/content";
import { img } from "@/lib/img";
import Button from "./ui/Button";

const styles = [
  { bg: "bg-c4", tab: "", sticky: "" },
  { bg: "bg-c8", tab: "ml-[25%]", sticky: "z-2" },
  { bg: "bg-c2", tab: "ml-[50%]", sticky: "z-4" },
  { bg: "bg-c6", tab: "ml-[75%]", sticky: "z-5" },
];

/** Stacking folder-style project cards (home "Our Work" + Projects page). */
export default function ProjectList({
  fadeFirst = true,
}: {
  fadeFirst?: boolean;
}) {
  return (
    <div className="flex flex-col gap-g12">
      {projects.map((p, i) => {
        const st = styles[i % styles.length];
        const fade = fadeFirst && i === 0;
        return (
          <div
            key={p.slug}
            data-reveal={fade ? "" : undefined}
            className={cn(
              "sticky top-[60px] w-full max-tab:static",
              st.sticky,
              fade &&
                "opacity-0 transition-opacity duration-[1500ms] ease-out-quad inview:opacity-100",
            )}
          >
            <div className="flex w-full flex-col items-start">
              <div
                className={cn(
                  "-mb-px ml-[-.1px] flex h-[60px] w-1/4 max-w-[310px] items-center justify-center [clip-path:url(#clip-project-tab)] max-tab:ml-0 max-tab:h-[55px] max-tab:w-[250px] max-mobl:h-[50px] max-mobl:w-[220px] max-mob:h-[45px] max-mob:w-[200px]",
                  st.bg,
                  st.tab,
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
                  st.bg,
                )}
              >
                <div className="flex max-w-[330px] flex-col items-start justify-between gap-g9 max-tab:max-w-none">
                  <div className="flex flex-col gap-g2">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 min-w-2 bg-n1" />
                      <p className="font-body text-b2 font-medium text-n1">
                        July 23, 2026
                      </p>
                    </div>
                    <div className="flex flex-col items-start gap-2">
                      <p className="font-heading text-h4 leading-2xl font-normal tracking-m text-n1 uppercase">
                        {p.title}
                      </p>
                      <p className="font-body text-b4 font-normal text-n1">
                        {p.excerpt}
                      </p>
                    </div>
                  </div>
                  <Button href={`/projects/${p.slug}`} variant="link">
                    View Project
                  </Button>
                </div>

                <Link
                  href={`/projects/${p.slug}`}
                  className="relative inline-block w-[60%] max-w-[665px] max-tab:w-full max-tab:max-w-none"
                >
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
        );
      })}
    </div>
  );
}
