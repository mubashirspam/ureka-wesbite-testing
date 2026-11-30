import { img } from "@/lib/img";
import Badge from "../ui/Badge";
import SectionLabel from "../ui/SectionLabel";
import Split from "../ui/Split";

const timeline = [
  {
    year: "2018",
    title: "Agency Launch",
    image: "image-1-7820b.webp",
    text: "Helping businesses transform ideas into meaningful digital experiences.",
  },
  {
    year: "2019",
    title: "Creative Beginning",
    image: "image-1-1-5586bd.webp",
    text: "Growing stronger with every successful client partnership built.",
  },
  {
    year: "2021",
    title: "Brand Evolution",
    image: "image-1-2-d7f2b3.webp",
    text: "Driven by innovation, delivering exceptional work every single day.",
  },
];

const heroTitle =
  "font-heading text-h1 leading-xl font-normal text-n4 uppercase";

export default function AboutIntro() {
  return (
    <section className="overflow-hidden px-p2">
      <div className="mx-auto w-full max-w-[1232px]">
        <div className="flex flex-col gap-g13">
          <p className="mr-0 ml-auto max-w-[630px] text-right font-heading text-h4 leading-2xl font-normal tracking-m text-n4 uppercase max-mob:text-left">
            We create strategic digital experiences that elevate brands, engage
            audiences, &amp; drive measurable business growth with confidence.
          </p>

          <div className="relative flex flex-col items-center justify-center gap-g1 text-center">
            <h1 data-reveal className={`group/split ${heroTitle}`}>
              <Split text="Elevate Your Brand" />
            </h1>
            <img
              src={img("vector-77-4aeb9.svg")}
              alt=""
              className="absolute top-[6px] right-[89%] animate-spin-8 xl2:right-[97%] max-tab:-top-px max-tab:right-[95%] max-mob:hidden max-mob:w-[22px]"
            />
            <div className="relative flex items-center justify-center">
              <SectionLabel
                white
                className="absolute -top-[15px] right-[19%] ml-[130px] rotate-[-11deg] bg-c2 max-tab:-top-[25px] max-tab:px-[30px] max-tab:py-[15px] max-mobl:-top-[42px] max-mobl:ml-0 max-mobl:rotate-none max-mob:hidden"
              >
                Development
              </SectionLabel>
              <Badge
                shape="group-18-5ac69.svg"
                className="relative max-w-[17%] max-mob:hidden"
              />
              <h2 data-reveal className={`group/split ${heroTitle}`}>
                <Split text="With Creativity" />
              </h2>
              <img
                src={img("star-2-1-bfb8e.svg")}
                alt=""
                className="absolute top-[13%] left-[42%] animate-spin-8 max-tab:left-[43%] max-tab:w-[35px] max-mobl:w-[27px] max-mob:top-[-8%] max-mob:left-[28%] max-mob:w-6"
              />
            </div>
            <SectionLabel
              white
              className="absolute -top-[27px] ml-[130px] bg-c1 max-tab:-top-[26px] max-tab:px-[30px] max-tab:py-[15px] max-mobl:-top-[42px] max-mobl:ml-0 max-mob:-top-10"
            >
              Development
            </SectionLabel>
            <div className="relative mt-[30px] mb-10 flex items-center justify-center max-tab:mb-[30px] max-mobl:mb-5 max-mob:mb-[10px]">
              <p
                data-reveal
                className="group/split -mt-[10px] font-label text-h2 leading-s font-medium text-n4 normal-case max-mobl:-mt-[7px]"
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
          </div>

          <div
            data-reveal
            className="grid w-full grid-cols-3 gap-g5 opacity-0 transition-opacity duration-[1500ms] ease-out-quad inview:opacity-100 max-tab:grid-cols-2 max-mob:grid-cols-1 max-mob:gap-y-g6"
          >
            {timeline.map((t) => (
              <div key={t.year} className="flex flex-col gap-g4">
                <div>
                  <p className="font-heading text-h3 leading-2xl font-normal text-n4 uppercase">
                    {t.year}
                  </p>
                  <p className="font-heading text-h4 leading-2xl font-normal tracking-m text-n4 uppercase">
                    {t.title}
                  </p>
                </div>
                <div className="w-full overflow-hidden">
                  <img
                    src={img(t.image)}
                    alt=""
                    loading="lazy"
                    className="h-full w-full"
                  />
                </div>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
