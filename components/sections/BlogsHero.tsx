import { img } from "@/lib/img";
import Split from "../ui/Split";

function Stars() {
  return (
    <div className="flex gap-[10px] max-tab:w-[12%] max-mob:hidden">
      <img
        src={img("vector-99-34d1d2.svg")}
        alt=""
        className="max-tab:w-[45%]"
      />
      <img
        src={img("vector-99-34d1d2.svg")}
        alt=""
        className="max-tab:w-[45%]"
      />
    </div>
  );
}

export default function BlogsHero() {
  return (
    <section className="px-p2 py-p7">
      <div className="mx-auto w-full max-w-[1232px]">
        <div className="relative flex flex-col items-center justify-center gap-g12">
          <div className="flex w-full max-w-[906px] items-center justify-between gap-g9 max-mob:justify-center">
            <Stars />
            <div className="h-[412px] w-[70%] overflow-hidden max-tab:h-[360px] max-mobl:h-[300px] max-mob:h-[260px] max-mob:w-full">
              <img
                src={img("rectangle-161124953-57e49.webp")}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <Stars />
          </div>
          <div className="text-center">
            <h1
              data-reveal
              className="group/split font-heading text-h1 leading-xl font-normal text-n4 uppercase"
            >
              <Split text="Creative" />
              <br />
              <Split text="Ideas & Insights" offset={8} />
            </h1>
          </div>
          <img
            src={img("shape-1-2-287e4b.svg")}
            alt=""
            className="absolute left-0 w-[11%] max-w-[136px] max-mob:bottom-[30%] max-mob:max-w-10"
          />
          <img
            src={img("shape-3-2-5fa314.svg")}
            alt=""
            className="absolute right-0 w-[13%] max-w-[140px] max-mob:bottom-[24%] max-mob:max-w-[60px]"
          />
        </div>
      </div>
    </section>
  );
}
