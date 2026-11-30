import { cn } from "@/lib/cn";
import { img } from "@/lib/img";
import Ticker from "./ui/Ticker";

const gallery = [
  "frame-33-b4b86.webp",
  "frame-26-2e753.webp",
  "frame-34-2ed73.webp",
  "frame-28-af12f.webp",
  "frame-35-fef77.webp",
  "frame-30-c5e0b.webp",
  "frame-31-15f98.webp",
  "frame-32-324be.webp",
];

const services = [
  "Experienced Digital Experts",
  "Customized Marketing Strategies",
  "Transparent Communication",
  "Data-Driven Decisions",
  "Affordable Pricing",
  "Proven Track Record",
];

const fadeIn =
  "opacity-0 transition-opacity duration-[1500ms] ease-out-quad inview:opacity-100";

export function GalleryTicker({
  variant = "home",
}: {
  variant?: "home" | "about";
}) {
  const about = variant === "about";
  return (
    <section
      data-reveal
      className={cn(
        "flex items-end gap-3 overflow-hidden",
        about ? "pt-5 pb-p3" : "",
        fadeIn,
      )}
    >
      <Ticker
        duration={20}
        gap="12px"
        trackClassName={cn("gap-3", about ? "items-start" : "items-end")}
      >
        {gallery.map((src) => (
          <img
            key={src}
            src={img(src)}
            alt=""
            loading="lazy"
            className="max-w-[295px] min-w-[295px] max-tab:max-w-[230px] max-tab:min-w-[230px] max-mobl:max-w-[200px] max-mobl:min-w-[200px] max-mob:max-w-[160px] max-mob:min-w-[160px]"
          />
        ))}
      </Ticker>
    </section>
  );
}

function ServiceItems() {
  return (
    <>
      {services.map((s) => (
        <div key={s} className="contents">
          <img
            src={img("layer-2-6-f79d9.svg")}
            alt=""
            className="w-[22px] min-w-[22px]"
          />
          <p className="font-heading text-b1 leading-xl font-normal tracking-l break-keep whitespace-nowrap text-n1 uppercase">
            {s}
          </p>
        </div>
      ))}
    </>
  );
}

export function ServiceTicker({
  variant = "home",
}: {
  variant?: "home" | "services" | "blog";
}) {
  const rows = (
    <>
      {/* Mirrored row: scrolls to the right */}
      <div className="flex gap-g7 bg-forest py-[14px] [transform:rotateY(180deg)] transform-3d">
        <Ticker
          duration={30}
          gap="var(--g7)"
          trackClassName="gap-g7 [transform:rotateY(180deg)] transform-3d"
        >
          <ServiceItems />
        </Ticker>
      </div>
      <div className="flex gap-g7 bg-c2 py-[14px]">
        <Ticker duration={30} gap="var(--g7)" trackClassName="gap-g7">
          <ServiceItems />
        </Ticker>
      </div>
    </>
  );

  if (variant === "home") {
    return (
      <section
        data-reveal
        className={cn("flex flex-col gap-[10px] overflow-hidden pt-3", fadeIn)}
      >
        {rows}
      </section>
    );
  }

  return (
    <section
      data-reveal
      className={cn(
        "relative flex flex-col gap-[10px] overflow-visible",
        variant === "services"
          ? "-mt-[210px] mb-[60px] rotate-5 pt-3 max-tab:-mt-[175px] max-tab:mb-5 max-mobl:-mt-[85px] max-mob:-mt-[78px] max-mob:mb-0"
          : "-mt-10 mb-0 rotate-[-3deg] pt-0 max-mobl:-mt-[25px]",
        fadeIn,
      )}
    >
      <div className="-ml-[10%] flex min-w-[112%] flex-col gap-3">{rows}</div>
    </section>
  );
}
