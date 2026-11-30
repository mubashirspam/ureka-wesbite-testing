import { cn } from "@/lib/cn";
import { img } from "@/lib/img";
import Split from "./ui/Split";
import SectionLabel from "./ui/SectionLabel";

const faqs = [
  {
    q: "How do I get started with your agency?",
    a: "Simply contact us for a free consultation, and we'll discuss your goals and recommend the best solutions for your business.",
    bg: "bg-c3",
    light: false,
    shape: "union-7-46859.svg",
  },
  {
    q: "How can your agency help grow my business?",
    a: "We provide branding, web design, and digital solutions tailored to your business goals and designed to help you grow online.",
    bg: "bg-c6",
    light: true,
    shape: "union-8-df368.svg",
  },
  {
    q: "What can I expect when working with agency?",
    a: "We create modern digital experiences with strategic design, seamless development, and a focus on measurable business growth.",
    bg: "bg-c5",
    light: false,
    shape: "union-9-b3694.svg",
  },
  {
    q: "How can your team help bring my vision to life?",
    a: "Partner with our team to build a high-performing website that engages your audience and drives lasting business results.",
    bg: "bg-c4",
    light: true,
    shape: "union-10-b5248.svg",
  },
];

export default function Faq() {
  return (
    <section className="px-p2 py-p7">
      <div className="mx-auto w-full max-w-[1232px]">
        <div className="relative flex flex-col gap-g11">
          <div className="relative flex max-w-[500px] flex-col justify-center gap-g5 max-tab:max-w-[450px] max-mobl:max-w-none max-mobl:items-center max-mob:text-center">
            <SectionLabel
              white
              className="absolute right-[85px] -mt-[27px] rotate-[-11deg] bg-c1 max-mobl:static max-mobl:mt-0 max-mobl:rotate-none"
            >
              Questions?
            </SectionLabel>
            <h2 data-reveal className="group/split">
              <Split text="Quick Answers?" />
            </h2>
          </div>

          <div className="flex flex-col max-tab:gap-g9">
            {faqs.map((f, i) => {
              const left = i % 2 === 1;
              return (
                <div
                  key={f.q}
                  className={cn(
                    "flex w-full items-center justify-end gap-g12",
                    left && "flex-row-reverse",
                  )}
                >
                  <div
                    className={cn(
                      "flex items-center gap-4 max-mob:hidden",
                      left
                        ? "transform-3d [transform:rotateX(0)_rotateY(-180deg)_rotate(-19deg)]"
                        : "rotate-[-19deg]",
                    )}
                  >
                    <p
                      data-reveal
                      className={cn(
                        "group/split font-label text-b2 font-medium text-n4 italic",
                        left &&
                          "transform-3d [transform:rotateX(0)_rotateY(180deg)_rotate(0)]",
                      )}
                    >
                      <Split text="Get started with a free consultation" />
                    </p>
                    <img
                      src={img("vector-89-529e9.svg")}
                      alt=""
                      className="-mb-4 rotate-[72deg] max-tab:max-w-[50px]"
                    />
                  </div>

                  <div
                    className={cn(
                      "relative mb-p3 flex max-w-[575px] flex-col items-start gap-g3 p-p3",
                      f.bg,
                    )}
                  >
                    <p
                      data-reveal
                      className={cn(
                        "group/split max-w-[400px] font-heading text-h4 leading-2xl font-normal tracking-m uppercase",
                        f.light ? "text-n1" : "text-n4",
                      )}
                    >
                      <Split text={f.q} />
                    </p>
                    <p
                      data-reveal
                      className={cn(
                        "group/split font-body text-b4 leading-xl font-normal",
                        f.light ? "text-n1" : "text-n3",
                      )}
                    >
                      <Split text={f.a} />
                    </p>
                    <img
                      src={img(f.shape)}
                      alt=""
                      className="absolute -bottom-[38px] left-[46%] max-tab:-bottom-[35px] max-mob:-bottom-[26px] max-mob:max-w-[50px]"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
