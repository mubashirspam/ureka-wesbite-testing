import { cn } from "@/lib/cn";
import { img } from "@/lib/img";
import Button from "./ui/Button";
import Split from "./ui/Split";
import Ticker from "./ui/Ticker";

const lightBrands: [string, string][] = [
  ["logo-2026-07-23t151813-637-b747f.svg", "vector-3-10-31b6c.svg"],
  ["logo-2026-07-23t151838-260-09805.svg", "vector-3-6-6a770.svg"],
  ["logo-2026-07-23t151822-866-8421a.svg", "vector-3-9-067f9.svg"],
  ["logo-2026-07-23t151818-120-2eb16.svg", "vector-3-8-fab83.svg"],
  ["logo-2026-07-23t151829-831-897a1.svg", "vector-3-9-067f9.svg"],
  ["logo-2026-07-23t151805-484-10f17.svg", "vector-3-8-fab83.svg"],
];

const darkBrands: [string, string][] = [
  ["logo-2026-07-24t205240-884-f51eb.svg", "vector-3-13-5e06f7.svg"],
  ["logo-2026-07-24t205231-084-a92ec.svg", "vector-3-14-9fd3ff.svg"],
  ["logo-2026-07-24t205222-502-c6c8d.svg", "vector-3-11-5a88c8.svg"],
  ["logo-2026-07-24t205236-227-94261.svg", "vector-3-12-f1558f.svg"],
  ["logo-2026-07-24t205314-788-274a0.svg", "vector-3-11-5a88c8.svg"],
  ["logo-2026-07-24t205323-565-b8ba3.svg", "vector-3-12-f1558f.svg"],
];

const fadeIn =
  "opacity-0 transition-opacity duration-[1500ms] ease-out-quad inview:opacity-100";

export default function Banner({ variant = "light" }: { variant?: "light" | "dark" }) {
  const dark = variant === "dark";
  const brands = dark ? darkBrands : lightBrands;
  return (
    <section
      className={cn(
        "overflow-hidden px-p2 py-p7",
        dark
          ? "bg-n4 bg-[url('/images/mask-group-11-9ec09.svg')] bg-cover bg-center bg-no-repeat"
          : "max-tab:pt-p12",
      )}
    >
      <div className="mx-auto w-full max-w-[1232px]">
        <div className="relative flex flex-col items-center gap-g9 text-center">
          <div className="relative flex max-w-[840px] flex-col items-center text-center">
            <div className="relative max-w-[655px] max-tab:max-w-[567px] max-mobl:max-w-none">
              <h2 data-reveal className={cn("group/split", dark && "text-n1")}>
                <Split text="Transform Your Digital" />
              </h2>
              <img
                src={img("vector-87-a600c.svg")}
                alt=""
                className="absolute -top-5 left-[16%] animate-spin-10r max-tab:left-[12%] max-mobl:left-0 max-mobl:w-5 max-mob:top-0 max-mob:left-[-4%]"
              />
              <img
                src={img("star-2-2-1896e.svg")}
                alt=""
                className="absolute right-[12%] bottom-[36%] animate-spin-10 xl2:right-[6%] max-tab:bottom-[93%] max-mobl:w-[30px]"
              />
            </div>
            <div className="relative flex w-full justify-center gap-[252px] max-tab:gap-[150px] max-mobl:gap-[130px] max-mob:w-[85%] max-mob:justify-between max-mob:gap-20">
              <h2 data-reveal className={cn("group/split", dark && "text-n1")}>
                <Split text="Start" />
              </h2>
              <h2 data-reveal className={cn("group/split", dark && "text-n1")}>
                <Split text=" Today" />
              </h2>
              <img
                src={img("vector-2-5-24631.svg")}
                alt=""
                className="absolute bottom-4 -left-4 animate-pulse-wobble max-tab:left-[12%] max-mobl:w-5 max-mob:bottom-3 max-mob:left-[-3%]"
              />
              <img
                src={img("layer-2-8-27942.svg")}
                alt=""
                className="absolute -right-[10px] bottom-0 animate-pulse-scale max-tab:right-[11%] max-mobl:w-[30px] max-mob:right-[-10%]"
              />
            </div>
          </div>

          <img
            src={img("banner-monsters-7bf69.webp")}
            alt=""
            loading="lazy"
            className="pointer-events-none relative z-2 -mt-[18%] -ml-[5%] w-[36.5247%] max-w-[450px] max-mob:-mt-[25%]"
          />

          <div
            data-reveal
            className={cn(
              "flex max-w-[524px] flex-col items-center gap-g5",
              fadeIn,
            )}
          >
            <h3 className={cn("text-h4 leading-2xl tracking-m", dark && "text-n1")}>
              Transform Your Digital Presence with innovative strategies
              creative solutions
            </h3>
            <Button href="/contact" variant="linkOrange">
              Book a Free Call
            </Button>
          </div>

          <img
            src={img("vector-86-02af4.svg")}
            alt=""
            className="absolute -top-[7%] left-[5%] w-[11%] animate-pulse-scale max-tab:top-0 max-tab:left-[-2%] max-tab:w-[7%] max-mob:hidden"
          />
          <img
            src={img("group-67-815ad.svg")}
            alt=""
            className="absolute right-0 bottom-0 w-[10%] animate-pulse-wobble"
          />
        </div>
      </div>
      <div
        data-reveal
        className={cn("mt-p6 flex justify-center gap-g4", fadeIn)}
      >
        <Ticker
          copies={3}
          duration={18}
          gap="var(--g4)"
          trackClassName="flex-row gap-g4"
        >
          {brands.map(([logo, bg], i) => (
            <div
              key={i}
              className="relative flex h-[182px] w-[278px] min-w-[278px] items-center justify-center max-tab:h-[130px] max-tab:w-[200px] max-tab:min-w-[200px] max-mobl:h-[100px] max-mobl:w-[160px] max-mobl:min-w-[160px] max-mobl:px-10 max-mob:h-[90px] max-mob:w-[140px] max-mob:min-w-[140px] max-mob:px-[30px]"
            >
              <img src={img(logo)} alt="" className="relative z-2" />
              <img
                src={img(bg)}
                alt=""
                className="pointer-events-none absolute w-full"
              />
            </div>
          ))}
        </Ticker>
      </div>
    </section>
  );
}
