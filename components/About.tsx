import Split from "./ui/Split";
import { img } from "@/lib/img";

const card =
  "absolute bottom-[10%] flex max-w-[125px] flex-col items-center gap-[10px] bg-n2 px-2 pt-2 pb-3 text-center shadow-[0_4px_8px_#0000001a,0_14px_14px_#00000017] max-tab:hidden";

export default function About() {
  return (
    <>
      <section className="h-8 bg-[url('/images/divider-2-60957.svg')] bg-cover bg-center bg-no-repeat max-mobl:h-5" />
      <section className="px-p2 pt-p9 pb-p7">
        <div className="mx-auto w-full max-w-[1232px]">
          <div className="relative mx-auto flex max-w-[940px] flex-col items-center gap-g9 text-center">
            <div className="relative mb-10 flex rotate-[-18deg] items-center justify-center max-tab:mb-[30px] max-mobl:mb-5 max-mob:mb-[10px]">
              <p
                data-reveal
                className="group/split -mt-[10px] font-label text-h3 leading-s font-medium text-n4 normal-case max-mobl:-mt-[7px]"
              >
                <Split text="Since " />
                <span className="font-body font-bold tracking-[-1px]">
                  <Split text="2012" offset={5} />
                </span>
              </p>
              <img
                src={img("group-27-1-4a703.svg")}
                alt=""
                className="pointer-events-none absolute w-full min-w-[135%]"
              />
            </div>

            <div className="relative">
              <h2
                data-reveal
                className="group/split max-w-[900px] font-heading text-h3 leading-2xl font-normal text-n4 uppercase"
              >
                <Split
                  text={
                    "Our experienced\u00a0\u00a0team combines creativity technology data-driven strategies\u00a0\u00a0deliver impact solutions that increase\u00a0"
                  }
                />
              </h2>
              <img
                src={img("group-56-6189b.svg")}
                alt=""
                className="absolute -top-[52px] right-[10px] max-mob:-top-[38px] max-mob:max-w-[50px]"
              />
            </div>

            <div
              data-reveal
              className="flex max-w-[500px] justify-center gap-g8 opacity-0 transition-opacity duration-[1500ms] ease-out-quad inview:opacity-100"
            >
              <img
                src={img("logoipsum-232-1-1-bbf95.svg")}
                alt=""
                className="w-[32%] opacity-[.77]"
              />
              <img
                src={img("logoipsum-231-1-1-ca2bd.svg")}
                alt=""
                className="w-[20%] opacity-[.77]"
              />
              <img
                src={img("frame-2-1-35277.svg")}
                alt=""
                className="w-[33%] opacity-[.77]"
              />
            </div>

            <div className={`${card} -left-[18%] rotate-[16deg]`}>
              <img src={img("frame-24-d906d.webp")} alt="" className="w-full" />
              <p className="font-label text-b1 font-semibold">2026</p>
            </div>
            <div className={`${card} -right-[10%] rotate-[-16deg]`}>
              <img
                src={img("frame-24-1-95a63.webp")}
                alt=""
                className="w-full"
              />
              <p className="font-label text-b1 font-semibold">Work space</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
