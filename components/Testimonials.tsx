import { cn } from "@/lib/cn";
import { img } from "@/lib/img";
import Split from "./ui/Split";
import SectionLabel from "./ui/SectionLabel";

const reviews = [
  {
    quote:
      "“They completely transformed our online presence. The website looks modern, fast, and professional. Highly recommended!”",
    name: "Sarah Johnson",
    role: "Business Owner",
    avatar: "avatar-sarah-1493c.avif",
    light: false,
    card: "relative z-1 ml-10 rotate-[-13deg] bg-c5 max-tab:ml-0 max-tab:rotate-none",
  },
  {
    quote:
      "“After launching our new e-commerce site, started our sales doubled. Excellent design and strategy work!”",
    name: "Michael Lee",
    role: "Entrepreneur",
    avatar: "avatar-michael-1a560.webp",
    light: true,
    card: "absolute left-1/4 z-3 rotate-[8deg] bg-c6 max-tab:relative max-tab:left-0 max-tab:rotate-none",
  },
  {
    quote:
      "“Our SEO rankings improved within a few months, and we started getting consistent leads. The team is very responsive.”",
    name: "David Smith",
    role: "David Smith",
    avatar: "avatar-david-8afd7.avif",
    light: false,
    card: "absolute right-[24%] z-4 rotate-[-10deg] bg-c7 max-tab:relative max-tab:right-0 max-tab:rotate-none",
  },
  {
    quote:
      "“Outstanding design, smooth communication, and exceptional results from beginning to project completion.”",
    name: "Olivia Davis",
    role: "Startup Founder",
    avatar: "avatar-olivia-eea88.avif",
    light: true,
    card: "relative z-5 mr-10 rotate-[13deg] bg-c2 max-tab:mr-0 max-tab:rotate-none",
  },
];

export default function Testimonials() {
  return (
    <section className="px-p2 pt-p11 pb-p7">
      <div className="mx-auto w-full max-w-[1232px]">
        <div className="relative flex flex-col items-start gap-p6 max-tab:gap-g11">
          <div className="relative flex max-w-[600px] flex-col items-start gap-g5 max-mobl:max-w-[400px]">
            <SectionLabel className="absolute -top-[37px] left-[185px] rotate-[-20deg] bg-c1 max-tab:top-[-35%] max-tab:left-[19%] max-mobl:static max-mobl:rotate-none">
              Testimonials
            </SectionLabel>
            <h2 data-reveal className="group/split">
              <Split text="our Client Reviews" />
            </h2>
          </div>

          <div className="absolute top-[28%] left-[48%] flex rotate-[24deg] flex-col items-start gap-[10px] max-tab:top-[7%] max-tab:right-0 max-tab:left-auto max-mob:top-[3%]">
            <p
              data-reveal
              className="group/split font-label text-b2 font-medium text-n4 max-mob:text-b1"
            >
              <Split text="Our Clients Say" />
            </p>
            <img
              src={img("vector-85-55b4b.svg")}
              alt=""
              className="mt-[10px] animate-wiggle max-tab:max-w-[45px] max-mob:ml-[5px] max-mob:w-[30px]"
            />
          </div>

          <div
            data-reveal
            className="relative flex w-full items-center justify-between opacity-0 transition-opacity duration-[1500ms] ease-out-quad inview:opacity-100 max-tab:grid max-tab:grid-cols-2 max-tab:gap-g5 max-mob:grid-cols-1"
          >
            {reviews.map((r) => (
              <div
                key={r.name}
                className={cn(
                  "flex max-w-[380px] cursor-default flex-col justify-between gap-g11 px-p2 py-p3 transition-all duration-300 ease-in-out [clip-path:url(#clip-scallop)] hover:z-9 max-tab:h-full max-tab:w-full max-tab:max-w-none",
                  r.card,
                )}
              >
                <div className="flex flex-col items-start gap-g5 max-mobl:gap-g3">
                  <img
                    src={img(
                      r.light
                        ? "quote-light-2cd59.svg"
                        : "quote-dark-52852.svg",
                    )}
                    alt=""
                  />
                  <p
                    className={cn(
                      "text-b4 leading-m font-medium",
                      r.light ? "text-n2" : "text-n4",
                    )}
                  >
                    {r.quote}
                  </p>
                </div>
                <div className="flex justify-between">
                  <div className="flex flex-col items-start gap-1.5">
                    <p
                      className={cn(
                        "font-heading text-b1 font-normal tracking-l uppercase",
                        r.light ? "text-n2" : "text-n4",
                      )}
                    >
                      {r.name}
                    </p>
                    <p
                      className={cn(
                        "text-b2 font-normal",
                        r.light ? "text-n2" : "text-n4",
                      )}
                    >
                      {r.role}
                    </p>
                  </div>
                  <img
                    src={img(r.avatar)}
                    alt=""
                    loading="lazy"
                    className="absolute -right-[25px] -bottom-[50px] h-[150px] w-[150px] min-w-[150px] object-cover object-[50%_2%] [clip-path:url(#clip-avatar)] max-tab:-bottom-[45px] max-tab:h-[140px] max-mobl:-right-4 max-mobl:-bottom-[30px] max-mobl:h-[100px] max-mobl:w-[100px] max-mobl:min-w-[100px] max-mob:-right-3 max-mob:-bottom-[35px]"
                  />
                </div>
              </div>
            ))}
          </div>

          <img
            src={img("frame-2026-07-23t130654-023-d2893.svg")}
            alt=""
            className="absolute -top-[45px] right-10 w-1/4 animate-pulse-scale max-w-[232px] rotate-[-32deg] max-tab:hidden"
          />
        </div>
      </div>
    </section>
  );
}
