import { img } from "@/lib/img";
import Button from "./ui/Button";
import Split from "./ui/Split";
import SectionLabel from "./ui/SectionLabel";

export default function Cta() {
  return (
    <section className="relative overflow-hidden bg-c1 bg-[url('/images/mask-group-10-e29a1.svg')] bg-cover bg-center bg-no-repeat px-p2 py-p7">
      <div className="mx-auto w-full max-w-[1232px]">
        <div className="flex max-w-[490px] flex-col items-start gap-g12 max-tab:max-w-none max-mob:gap-g6">
          <div className="relative flex flex-col items-start gap-g5">
            <SectionLabel
              white
              className="absolute left-[100px] -mt-10 rotate-[-11deg] bg-c2 max-tab:left-[60px] max-tab:-mt-12 max-mobl:static max-mobl:mt-0 max-mobl:ml-0 max-mobl:rotate-none"
            >
              Build &amp; Grow
            </SectionLabel>
            <h2 data-reveal className="group/split text-n1">
              <Split text="Let’s Build Together" />
            </h2>
            <p className="max-w-[420px] font-body text-b4 leading-m font-medium text-n1">
              Let’s Build Together and turn your ideas into powerful digital
              solutions. We collaborate closely with you to design.
            </p>
          </div>
          <div>
            <Button href="/contact" variant="white">
              Book a Free Call
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute right-0 bottom-0 flex h-full w-1/2 items-center justify-center max-tab:static max-tab:mt-p3 max-tab:w-full">
        <img
          src={img("cta-beanie-portrait.jpg")}
          alt=""
          loading="lazy"
          data-reveal
          className="static h-full w-full translate-x-[100px] scale-110 object-cover transition-[translate,scale] duration-[1200ms] ease-out-cubic inview:translate-x-0 inview:scale-100"
        />
        <div
          data-reveal
          className="absolute -left-[103px] flex w-full max-w-[206px] scale-0 transition-[scale] duration-700 ease-out-cubic inview:scale-100 items-center justify-center max-tab:top-[26%] max-tab:right-[30px] max-tab:left-auto max-tab:max-w-[170px] max-mobl:top-[34%] max-mobl:w-1/5 max-mob:hidden"
        >
          <img src={img("group-19-41a6c.svg")} alt="" className="w-full" />
          <img
            src={img("badge-text-cta-91028.svg")}
            alt=""
            className="absolute w-[63%] animate-spin-10"
          />
          <img
            src={img("layer-2-9-d9baa.svg")}
            alt=""
            className="absolute w-[30%]"
          />
        </div>
      </div>
    </section>
  );
}
