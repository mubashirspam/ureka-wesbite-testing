import { img } from "@/lib/img";
import ProjectList from "./ProjectList";
import Split from "./ui/Split";
import SectionLabel from "./ui/SectionLabel";

export default function Portfolio() {
  return (
    <section className="bg-n4 bg-[url('/images/mask-group-11-9ec09.svg')] bg-cover bg-fixed bg-center bg-no-repeat px-p2 pt-p11 pb-p7">
      <div className="mx-auto w-full max-w-[1232px]">
        <div className="relative flex flex-col gap-g11">
          <div className="absolute top-0 left-0 flex rotate-[-25deg] flex-row items-start gap-5 max-tab:hidden max-mob:top-[3%]">
            <p className="font-label text-b2 font-medium text-n1 max-mob:text-b1">
              Our Project
            </p>
            <img
              src={img("vector-91-333e3.svg")}
              alt=""
              className="mt-[14px] -ml-[3px] animate-wiggle max-tab:max-w-[45px] max-mob:ml-[5px] max-mob:w-[30px]"
            />
          </div>

          <div className="static mx-auto flex flex-col items-center gap-g5 text-center">
            <SectionLabel
              white
              className="absolute -top-[46px] ml-[100px] rotate-[-11deg] bg-c2 max-mobl:static max-mobl:ml-0 max-mobl:rotate-none"
            >
              Portfolio
            </SectionLabel>
            <h2 data-reveal className="group/split text-n1">
              <Split text="Our Work" />
            </h2>
          </div>

          <ProjectList />
        </div>
      </div>
    </section>
  );
}
