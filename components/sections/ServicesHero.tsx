import { img } from "@/lib/img";
import Badge from "../ui/Badge";
import Split from "../ui/Split";

export default function ServicesHero() {
  return (
    <section className="relative overflow-visible px-p2 pt-p7 pb-p11">
      <div className="mx-auto w-full max-w-[1232px]">
        <div className="flex flex-col gap-g11">
          <div className="relative flex w-full items-end justify-between gap-g3 max-tab:flex-col max-tab:items-start">
            <h1
              data-reveal
              className="group/split max-w-[750px] font-heading text-h1 leading-xl font-normal text-n4 uppercase"
            >
              <Split text="Digital Solutions" />
            </h1>
            <p className="max-w-[445px] text-right font-heading text-h4 leading-2xl font-normal tracking-m text-n4 uppercase max-tab:max-w-none max-tab:text-left">
              Innovative solutions, exceptional digital experiences.
            </p>
            <Badge
              text="badge-text-cta-91028.svg"
              logo="layer-2-1-8f534e.svg"
              className="absolute right-[300px] bottom-[-47%] z-4 max-w-[17%] max-mobl:right-[200px] max-mob:right-0 max-mob:bottom-[-27%] max-mob:max-w-[23%]"
            />
          </div>
          <div className="relative overflow-hidden [clip-path:polygon(100%_0%,100%_50%,100%_100%,100%_100%,0%_87%,0%_0%)]">
            <img
              src={img("c3efd009207406b57f3542f763ae4bbcccde0892-74969.webp")}
              alt=""
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 h-full w-full bg-[#0000004d]" />
          </div>
        </div>
      </div>
    </section>
  );
}
