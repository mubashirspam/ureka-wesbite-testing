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

const fadeIn = "opacity-0 transition-opacity duration-[1500ms] ease-out-quad inview:opacity-100";

export function GalleryTicker() {
  return (
    <section data-reveal className={cn("flex items-end gap-3 overflow-hidden", fadeIn)}>
      <Ticker duration={20} gap="12px" trackClassName="items-end gap-3">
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
          <img src={img("layer-2-6-f79d9.svg")} alt="" className="w-[22px] min-w-[22px]" />
          <p className="font-heading text-b1 leading-xl font-normal tracking-l break-keep whitespace-nowrap text-n1 uppercase">
            {s}
          </p>
        </div>
      ))}
    </>
  );
}

export function ServiceTicker() {
  return (
    <section data-reveal className={cn("flex flex-col gap-[10px] overflow-hidden pt-3", fadeIn)}>
      {/* Mirrored row: scrolls to the right */}
      <div className="flex gap-g7 bg-forest py-[14px] [transform:rotateY(180deg)] transform-3d">
        <Ticker duration={30} gap="var(--g7)" trackClassName="gap-g7 [transform:rotateY(180deg)] transform-3d">
          <ServiceItems />
        </Ticker>
      </div>
      <div className="flex gap-g7 bg-c2 py-[14px]">
        <Ticker duration={30} gap="var(--g7)" trackClassName="gap-g7">
          <ServiceItems />
        </Ticker>
      </div>
    </section>
  );
}
