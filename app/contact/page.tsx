import type { Metadata } from "next";
import ContactForm from "@/components/sections/ContactForm";
import SectionLabel from "@/components/ui/SectionLabel";
import Split from "@/components/ui/Split";
import { cn } from "@/lib/cn";
import { img } from "@/lib/img";

export const metadata: Metadata = { title: "Contact - Ureka" };

const offices = [
  { city: "Delhi, India", email: "delhi@agenflow.com", bg: "bg-n4", dots: 1 },
  {
    city: "New York, US",
    email: "nyusa@agenflow.com",
    bg: "bg-forest",
    dots: 2,
  },
  {
    city: "Berlin, Germany",
    email: "berlin@agenflow.com",
    bg: "bg-c1",
    dots: 3,
  },
];

const gallery = [
  "rectangle-161124955-94abb.webp",
  "rectangle-161124956-bfc31.webp",
  "rectangle-161124957-ca10e.webp",
  "rectangle-161124955-1-bc7d5d.webp",
  "rectangle-161124956-1-18f355.webp",
  "rectangle-161124957-1-daa699.webp",
];

const fadeIn =
  "opacity-0 transition-opacity duration-[1500ms] ease-out-quad inview:opacity-100";
const label =
  "absolute -top-[46px] ml-[100px] rotate-[-11deg] bg-c2 max-mobl:static max-mobl:ml-0 max-mobl:rotate-none";

export default function ContactPage() {
  return (
    <>
      <section className="px-p2 py-p7">
        <div className="mx-auto w-full max-w-[1232px]">
          <div className="relative flex flex-col items-center gap-g5 text-center">
            <h1
              data-reveal
              className="group/split font-heading text-h1 leading-xl font-normal text-n4 uppercase"
            >
              <Split text="Get in touch" />
            </h1>
          </div>
        </div>
      </section>

      <section className="px-p2 pb-p7">
        <div className="mx-auto w-full max-w-[1232px]">
          <div data-reveal className={cn("flex flex-col gap-g4", fadeIn)}>
            <div className="grid w-full grid-cols-3 gap-[10px] max-mobl:grid-cols-2 max-mob:grid-cols-1">
              {offices.map((o) => (
                <div
                  key={o.city}
                  className={cn(
                    "relative flex flex-col justify-center gap-g5 p-p1 max-tab:justify-between",
                    o.bg,
                  )}
                >
                  <div className="absolute right-5 flex items-center justify-end gap-1 max-tab:top-[45%] max-mob:top-[25px]">
                    {[0, 1, 2].map((d) => (
                      <div
                        key={d}
                        className={cn(
                          "h-[14px] w-[10px]",
                          d < o.dots ? "bg-n1" : "bg-[#ffffff4d]",
                        )}
                      />
                    ))}
                  </div>
                  <h2 className="font-heading text-h4 leading-2xl font-normal tracking-m text-n1 uppercase">
                    {o.city}
                  </h2>
                  <div className="flex w-full flex-wrap items-center justify-between gap-g1">
                    {[
                      { href: `mailto:${o.email}`, text: o.email },
                      { href: "tel:+(123)45678900", text: "+(123) 456 789 00" },
                    ].map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        className="font-body text-b2 leading-xl font-medium text-n1 no-underline opacity-80 transition-all duration-300 ease-in-out hover:opacity-100"
                      >
                        {l.text}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-px max-mobl:grid-cols-2">
              {gallery.map((g) => (
                <div
                  key={g}
                  className="relative inline-block max-w-full overflow-hidden"
                >
                  <img src={img(g)} alt="" loading="lazy" className="w-full" />
                  <div className="pointer-events-none absolute inset-0 h-full w-full bg-[#0000001a]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-p2 pt-p5 pb-p7 max-mobl:pt-p12">
        <div className="mx-auto w-full max-w-[1232px]">
          <div className="flex flex-col gap-g11">
            <div className="relative mx-auto flex max-w-[730px] flex-col items-center gap-g5 text-center">
              <SectionLabel white className={label}>
                Contact
              </SectionLabel>
              <h2 data-reveal className="group/split">
                <Split text="Feeding Hope, Together" />
              </h2>
            </div>
            <div
              data-reveal
              className={cn(
                "flex items-center justify-between gap-g12 max-tab:-mt-10 max-tab:flex-col max-mobl:-mt-5",
                fadeIn,
              )}
            >
              <div className="flex max-w-[500px] flex-col items-center gap-g7 text-center">
                <img src={img("group-142-5c842.avif")} alt="" />
                <div className="flex flex-col items-center gap-g3 text-center">
                  <h3 className="text-center">Need custom quote?</h3>
                  <p className="max-w-[270px] font-label text-b2 font-medium text-n4 italic">
                    Don’t let your ideas sit idle—slide into our inbox and let’s
                    make magic!
                  </p>
                </div>
              </div>
              <div className="w-full max-w-[640px] border-[3px] border-n4 bg-n1 p-p3 shadow-[4px_0_#000] max-tab:max-w-none">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-n4 bg-[url('/images/mask-group-13-efffe.svg')] bg-cover bg-center bg-no-repeat px-p2 pt-p11 pb-p7">
        <div className="mx-auto w-full max-w-[1232px]">
          <div className="flex flex-col gap-g11">
            <div className="relative mx-auto flex flex-col items-center gap-g5 text-center">
              <SectionLabel white className={label}>
                Booking
              </SectionLabel>
              <h2 data-reveal className="group/split text-n1">
                <Split text="Book a free call" />
              </h2>
            </div>
            <img
              data-reveal
              src={img("image-20-b2e22.webp")}
              alt=""
              className={cn(
                "w-full border-[10px] border-n1 max-tab:border-[6px] max-mobl:border-4 max-mob:border-[3px]",
                fadeIn,
              )}
            />
          </div>
        </div>
      </section>
    </>
  );
}
