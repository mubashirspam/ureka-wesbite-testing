import { img } from "@/lib/img";
import Split from "../ui/Split";

const title = "font-heading text-h1 leading-xl font-normal text-n1 uppercase";

export default function ProjectsHero() {
  return (
    <section className="bg-[linear-gradient(#0009,#0009),url('/images/rectangle-161124952-762f1.webp')] bg-[length:auto,cover] bg-[position:0_0,50%] bg-no-repeat px-p2 py-p7">
      <div className="mx-auto w-full max-w-[1232px]">
        <div className="flex flex-col items-center gap-[200px] max-tab:gap-g12">
          <div className="relative flex w-full flex-col max-tab:text-center">
            <h1 data-reveal className={`group/split ${title}`}>
              <Split text="Creative" />
            </h1>
            <div className="flex max-w-[970px] flex-col items-end max-tab:items-center max-tab:gap-g3">
              <h2 data-reveal className={`group/split ${title}`}>
                <Split text="Showcase" />
              </h2>
              <p className="max-w-[445px] text-right font-heading text-h4 leading-2xl font-normal tracking-m text-n1 uppercase max-tab:text-center">
                Purpose-driven projects, proven outcomes.
              </p>
            </div>
          </div>
          <div
            data-reveal
            className="flex flex-col items-center gap-g5 text-center opacity-0 transition-opacity duration-[1500ms] ease-out-quad inview:opacity-100"
          >
            <div className="flex justify-center gap-g8">
              <img
                src={img("logoipsum-232-1-fec55.svg")}
                alt=""
                className="w-[32%]"
              />
              <img
                src={img("logoipsum-231-1-fec58.svg")}
                alt=""
                className="w-[20%]"
              />
              <img src={img("frame-2-73fdb.svg")} alt="" className="w-[32%]" />
            </div>
            <p className="font-label text-h4 leading-xl font-medium text-n1 italic">
              “ Top Global Brand Studio ”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
