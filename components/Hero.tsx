import { cn } from "@/lib/cn";
import { img } from "@/lib/img";
import Split from "./ui/Split";
import Button from "./ui/Button";

const title = "font-heading text-h1 leading-xl font-normal text-n4 uppercase";
const labelBlock = "absolute flex items-center justify-center animate-pop";
const label =
  "relative z-2 -mb-1 font-heading text-b1 font-medium tracking-[.05em] text-n1 uppercase max-tab:text-[12px] max-mobl:text-[10px] max-mob:-mb-0.5 max-mob:text-[8px]";
const labelShape = "absolute w-full min-w-[150%] max-tab:pointer-events-none";

export default function Hero() {
  return (
    <section className="overflow-hidden px-p2 pt-p8">
      <div className="mx-auto w-full max-w-[1232px]">
        <div className="flex flex-col gap-g9">
          <div className="flex flex-col items-start">
            {/* Line 1 */}
            <div className="relative flex flex-row">
              <h1 data-reveal className={cn("group/split", title)}>
                <Split text="Transform" />
              </h1>
              <img
                src={img("vector-77-4aeb9.svg")}
                alt=""
                className="absolute -top-[2px] -left-[18px] animate-spin-8 max-mob:-top-[6px] max-mob:-left-3 max-mob:w-[22px]"
              />
              <div
                className={cn(
                  labelBlock,
                  "top-0 right-0 max-tab:-top-[22px] max-tab:-right-[6px] max-mobl:-top-4",
                )}
                style={{ animationDelay: "0.1s" }}
              >
                <p className={label}>Development</p>
                <img
                  src={img("vector-78-f39b8.svg")}
                  alt=""
                  className={labelShape}
                />
              </div>
            </div>

            {/* Line 2 */}
            <div className="relative flex flex-row items-center">
              <div
                className="relative flex w-[16%] animate-pop items-center justify-center"
                style={{ animationDelay: "0.1s" }}
              >
                <img src={img("group-18-5ac69.svg")} alt="" />
                <img
                  src={img("badge-text-hero-f173d.svg")}
                  alt=""
                  className="absolute w-[63%] animate-spin-10"
                />
                <img
                  src={img("layer-2-d8f87.svg")}
                  alt=""
                  className="absolute w-[30%]"
                />
              </div>
              <h2 data-reveal className={cn("group/split", title)}>
                <Split text="your dlgital" />
              </h2>
              <img
                src={img("star-2-1-bfb8e.svg")}
                alt=""
                className="absolute top-0 left-[45%] animate-spin-8 max-tab:left-[40%] max-mobl:w-[27px] max-mob:-top-[14%] max-mob:left-[44%] max-mob:w-6"
              />
              <div
                className={cn(
                  labelBlock,
                  "top-0 right-[16%] rotate-[-12deg] max-tab:-top-[14px] max-mobl:-top-[6px] max-mobl:right-[18%] max-mob:-top-3 max-mob:right-[10%]",
                )}
                style={{ animationDelay: "0.4s" }}
              >
                <p className={label}>Experience</p>
                <img
                  src={img("vector-79-f181d.svg")}
                  alt=""
                  className={labelShape}
                />
              </div>
            </div>

            {/* Line 3 */}
            <div className="relative flex flex-row">
              <h2 data-reveal className={cn("group/split", title)}>
                <Split text="Presence" />
              </h2>
              <img
                src={img("vector-2-4-ed5de.svg")}
                alt=""
                className="absolute bottom-[5px] -left-[14px] animate-spin-8 max-mob:bottom-[2px] max-mob:-left-[7px] max-mob:w-[17px]"
              />
              <div
                className={cn(
                  labelBlock,
                  "right-0 bottom-[15px] rotate-[-5deg] max-tab:-bottom-1 max-mobl:-bottom-0.5 max-mob:-bottom-1.5",
                )}
                style={{ animationDelay: "0.7s" }}
              >
                <p className={label}>Development</p>
                <img
                  src={img("vector-80-d32ec.svg")}
                  alt=""
                  className={labelShape}
                />
              </div>
            </div>
          </div>

          <div className="flex max-w-[442px] animate-hero-sub flex-col items-start gap-g7 max-mobl:max-w-none">
            <p className="leading-m text-n3">
              A results-driven digital agency helping startups and businesses
              grow online through strategy, development, and marketing.
            </p>
            <Button href="/contact">Book a Free Call</Button>
          </div>

          <img
            src={img("hero-illustration-ac7e8.svg")}
            alt=""
            className="mr-0 ml-auto -mt-[34%] w-[54%] max-w-[730px] animate-hero-rise max-mobl:mt-auto max-mobl:w-full"
          />
        </div>
      </div>
    </section>
  );
}
