import { cn } from "@/lib/cn";
import { img } from "@/lib/img";
import Button from "./ui/Button";
import Split from "./ui/Split";
import SectionLabel from "./ui/SectionLabel";

const plans = [
  {
    name: "Standard",
    desc: "Perfect for startups and small businesses building a professional online presence.",
    price: "$5,995/",
    bg: "bg-c7",
    features: [
      "Up to 5 Custom Website Pages",
      "Fully Responsive Across All Devices",
      "Modern & Professional Design",
      "Basic On-Page SEO Setup",
      "Speed & Performance Optimization",
      "30 Days of Free Technical Support",
    ],
  },
  {
    name: "Growth",
    desc: "Ideal for growing businesses that need advanced digital solutions seamlessly.",
    price: "$9,995/",
    bg: "bg-c9",
    features: [
      "Up to 15 Custom Website Pages",
      "CMS Integration for Content Management",
      "Advanced SEO Optimization",
      "Performance & Speed Optimization",
      "Speed & Performance Optimization",
      "90 Days of Priority Support",
    ],
  },
];

const fadeIn =
  "opacity-0 transition-opacity duration-[1500ms] ease-out-quad inview:opacity-100";
const border = img("group-100-6c1ef.svg");

function Perforation({ right }: { right?: boolean }) {
  return (
    <div
      className={cn(
        "absolute flex h-[89%] w-[10px] flex-col items-center justify-between gap-[19px] overflow-hidden max-tab:h-[91%] max-tab:gap-[15px] max-mobl:h-[93%] max-mobl:gap-[19px] max-mob:h-[96%]",
        right
          ? "right-5 max-mobl:right-2 max-mob:right-[5px]"
          : "left-5 max-mobl:left-2 max-mob:left-[5px]",
      )}
    >
      {Array.from({ length: 44 }).map((_, i) => (
        <div
          key={i}
          className="h-2 min-h-2 w-2 min-w-2 bg-n4 max-mob:h-[5px] max-mob:min-h-[5px] max-mob:w-[5px] max-mob:min-w-[5px]"
        />
      ))}
    </div>
  );
}

export default function Pricing() {
  return (
    <section className="bg-n4 bg-[url('/images/mask-group-10-e29a1.svg')] bg-cover bg-center bg-no-repeat px-p2 pt-p11 pb-p7">
      <div className="mx-auto w-full max-w-[1232px]">
        <div className="relative flex flex-col items-center gap-g11">
          <div className="relative mx-auto flex flex-col items-center gap-g5 text-center">
            <SectionLabel
              white
              className="absolute -top-[46px] ml-[100px] rotate-[-11deg] bg-c2 max-mobl:static max-mobl:ml-0 max-mobl:rotate-none"
            >
              Pricing
            </SectionLabel>
            <h2 data-reveal className="group/split text-n1">
              <Split text="Flexible Pricing" />
            </h2>
            <p
              data-reveal
              className={cn(
                "max-w-[590px] font-body text-b4 leading-m font-medium text-n1",
                fadeIn,
              )}
            >
              Simple, transparent pricing designed to fit businesses of every
              size. Select the plan that matches goals.
            </p>
          </div>

          <div
            data-reveal
            className={cn(
              "relative grid w-full grid-cols-2 gap-g4 overflow-hidden max-tab:grid-cols-1",
              fadeIn,
            )}
          >
            {plans.map((p) => (
              <div
                key={p.name}
                className={cn(
                  "relative flex h-full items-center overflow-hidden p-p4",
                  p.bg,
                )}
              >
                <div className="relative flex h-full w-full flex-col gap-g7 border-x border-[#2a2a2a4d]">
                  <img
                    src={border}
                    alt=""
                    className="absolute top-0 left-0 w-full"
                  />
                  <div className="flex flex-col items-start gap-g5 px-p1 pt-p1">
                    <div className="flex flex-col items-start gap-1">
                      <p className="font-heading text-h3 leading-2xl font-normal text-n4 uppercase">
                        {p.name}
                      </p>
                      <p className="max-w-[385px] text-n4">{p.desc}</p>
                    </div>
                    <div className="flex items-end">
                      <p className="font-heading text-h3 leading-l font-normal text-n4 uppercase">
                        {p.price}
                      </p>
                      <p className="font-heading text-h4 leading-2xl font-normal tracking-m text-n4 uppercase max-mob:text-b2">
                        mo
                      </p>
                      <p className="font-body text-b4 leading-xl font-normal text-n4 max-mob:text-b2">
                        USD
                      </p>
                    </div>
                  </div>

                  <div className="flex h-5 w-full justify-center border-y border-[#2a2a2a4d] bg-[#2a2a2a1a] max-mob:h-3">
                    <div className="h-full w-px bg-[#2a2a2a4d]" />
                  </div>

                  <div className="flex flex-col items-start gap-g2 px-p1 max-mob:gap-g1">
                    <p className="font-heading text-h4 leading-2xl font-normal tracking-m text-n4 uppercase">
                      Includes:
                    </p>
                    {p.features.map((f, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-g3 max-mob:items-start"
                      >
                        <img
                          src={img("turn-right-3-1-e7e34.svg")}
                          alt=""
                          className="w-[18px] min-w-[18px] max-mob:mt-[7px]"
                        />
                        <p className="text-n4 opacity-80">{f}</p>
                      </div>
                    ))}
                  </div>

                  <div className="relative w-full justify-center p-p1">
                    <Button href="/contact" variant="pricing">
                      Get Started NOW
                    </Button>
                    <img
                      src={border}
                      alt=""
                      className="absolute top-0 left-0 w-full"
                    />
                    <img
                      src={border}
                      alt=""
                      className="absolute bottom-0 left-0 w-full"
                    />
                  </div>
                </div>
                <Perforation />
                <Perforation right />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
