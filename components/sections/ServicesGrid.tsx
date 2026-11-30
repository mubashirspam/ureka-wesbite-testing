import Link from "next/link";
import { cn } from "@/lib/cn";
import { services } from "@/lib/content";
import { img } from "@/lib/img";

const objectSizes: Record<string, string> = {
  _01: "max-tab:max-w-[120px] max-mobl:max-w-[100px]",
  _02: "max-tab:max-w-[150px] max-mobl:max-w-[100px]",
  _03: "max-tab:max-w-[120px] max-mobl:max-w-[100px]",
  _04: "max-tab:max-w-[120px] max-mobl:max-w-[100px]",
  _05: "max-tab:max-w-[200px] max-mobl:max-w-[150px]",
};

export default function ServicesGrid() {
  return (
    <section className="overflow-hidden px-p2 pt-p7 pb-p9">
      <div className="mx-auto w-full max-w-[1232px]">
        <div className="grid grid-cols-2 gap-x-g12 gap-y-g13 max-mob:grid-cols-1">
          {services.map((s) => (
            <div
              key={s.slug}
              data-reveal
              className="opacity-0 transition-opacity duration-[1500ms] ease-out-quad inview:opacity-100"
            >
              <Link
                href={`/services/${s.slug}`}
                className="relative flex flex-col items-center"
              >
                <div
                  className="relative w-full border-[16px] max-tab:border-[10px] max-mobl:border-8"
                  style={{ borderColor: s.frame }}
                >
                  <div className="h-full w-full overflow-hidden">
                    <img
                      src={img(s.image)}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 h-full w-full bg-[#00000026]" />
                  <div
                    className="absolute top-5 -right-[55px] z-2 flex rotate-[-11deg] items-center justify-center px-10 py-[22px] text-b1 [clip-path:url(#clip-sticker)] max-tab:-right-[30px] max-mobl:-right-5 max-mobl:px-[30px] max-mobl:py-[15px]"
                    style={{ backgroundColor: s.labelBg }}
                  >
                    <p
                      className="font-heading text-b1 font-normal tracking-l uppercase"
                      style={{ color: s.labelColor }}
                    >
                      {s.label}
                    </p>
                  </div>
                  <img
                    src={img(s.object)}
                    alt=""
                    className={cn(
                      "absolute bottom-[140px] -left-10 z-2 rotate-[-12deg] max-tab:bottom-[100px] max-tab:-left-5 max-mobl:bottom-[60px]",
                      objectSizes[s.objectClass],
                    )}
                  />
                </div>
                <div
                  className="absolute -bottom-[25px] -mb-8 flex items-center justify-center px-[60px] py-[22px] text-b1 [clip-path:url(#clip-sticker)] max-tab:px-[30px] max-mobl:-mb-[15px] max-mobl:py-[15px]"
                  style={{ backgroundColor: s.titleBg }}
                >
                  <p
                    className={cn(
                      "text-center font-heading text-h4 leading-3xl font-normal tracking-m uppercase max-tab:text-b2",
                      s.wide
                        ? "max-w-[250px] max-tab:max-w-[212px] max-mobl:max-w-[200px]"
                        : "max-w-[212px]",
                    )}
                    style={{ color: s.titleColor }}
                  >
                    {s.title}
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
