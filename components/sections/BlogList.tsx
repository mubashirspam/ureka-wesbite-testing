import Link from "next/link";
import { cn } from "@/lib/cn";
import { blogs } from "@/lib/content";
import { img } from "@/lib/img";

const imagePos: Record<string, string> = {
  _02: "object-[96%_50%]",
  _03: "object-[81%_100%]",
};

export default function BlogList() {
  return (
    <section className="px-p2 py-p7">
      <div className="mx-auto w-full max-w-[1232px]">
        <div className="grid grid-cols-2 gap-x-g5 gap-y-6 max-tab:grid-cols-1">
          {blogs.map((b) => {
            const ink = b.light ? "text-n1" : "text-n4";
            return (
              <div
                key={b.slug}
                data-reveal
                className="opacity-0 transition-opacity duration-[1500ms] ease-out-quad inview:opacity-100"
              >
                <Link
                  href={`/blogs/${b.slug}`}
                  className="flex flex-col items-center gap-g5 border-4 border-n4 px-p2 pt-p5 pb-p3 text-center no-underline"
                  style={{ backgroundColor: b.bg }}
                >
                  <div className="relative flex items-center justify-center">
                    <div
                      className="relative z-2 h-[400px] w-full max-w-[400px] max-mob:h-[300px]"
                      style={{ clipPath: `url(#${b.clip})` }}
                    >
                      <img
                        src={img(b.image)}
                        alt=""
                        loading="lazy"
                        className={cn(
                          "h-full w-full object-cover",
                          imagePos[b.imageClass],
                        )}
                      />
                    </div>
                    <div
                      className="absolute h-[102%] w-[102%] max-w-[410px] bg-n1"
                      style={{ clipPath: `url(#${b.clip})` }}
                    />
                  </div>
                  <div className="flex flex-col items-center gap-g5">
                    <div className="flex flex-wrap justify-center gap-[10px]">
                      <div
                        className={cn(
                          "flex items-center gap-1 rounded-full border px-4 py-2",
                          b.light ? "border-n1" : "border-n4",
                        )}
                      >
                        <img
                          src={img(
                            b.light
                              ? "lightning-01-1-f5fedc.svg"
                              : "lightning-01-b9aee.svg",
                          )}
                          alt=""
                        />
                        <p className={cn("text-b3 font-bold", ink)}>
                          {b.category}
                        </p>
                      </div>
                      <div
                        className={cn(
                          "flex items-center gap-1 rounded-full border px-4 py-2",
                          b.light ? "border-n1" : "border-n4",
                        )}
                      >
                        <img
                          src={img(
                            b.light
                              ? "calendar-6-4c7a06.svg"
                              : "calendar-5-0432bb.svg",
                          )}
                          alt=""
                        />
                        <p className={cn("text-b3 font-bold", ink)}>{b.date}</p>
                      </div>
                    </div>
                    <h2
                      className={cn(
                        "max-w-[412px] font-heading text-h3 leading-2xl font-normal uppercase",
                        ink,
                      )}
                    >
                      {b.title}
                    </h2>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
