import Link from "next/link";
import { cn } from "@/lib/cn";
import { img } from "@/lib/img";

type Card = {
  href: string;
  title: string;
  wide?: boolean; // .service-title.style-02
  image: string;
  object: string;
  label: string;
  frame: string;
  labelBg: string;
  labelColor: string;
  titleBg: string;
  titleColor: string;
  wrapper: string;
  objectPos: string;
};

const cards: Card[] = [
  {
    href: "/services/social-media-marketing",
    title: "Social Media Marketing",
    image: "group-137-28823.webp",
    object: "group-69-f1c4c.svg",
    label: "Promotion",
    frame: "#82a0ff",
    labelBg: "#f26c17",
    labelColor: "white",
    titleBg: "#82a0ff",
    titleColor: "white",
    wrapper: "relative z-5",
    objectPos: "max-tab:max-w-[120px] max-mobl:max-w-[100px]",
  },
  {
    href: "/services/branding-identity-design",
    title: "Branding & Identity Design",
    wide: true,
    image: "group-44-1-1-278a6.webp",
    object: "group-73-897b2.svg",
    label: "Engagement",
    frame: "#2d7864",
    labelBg: "#82a0ff",
    labelColor: "white",
    titleBg: "#2d7864",
    titleColor: "white",
    wrapper:
      "absolute z-2 -mr-[400px] -mb-[50px] rotate-12 scale-80 hover:z-9 hover:mb-0 hover:scale-100 max-tab:relative max-tab:mr-0 max-tab:mb-0 max-tab:rotate-none max-tab:scale-100",
    objectPos: "max-tab:max-w-[150px] max-mobl:max-w-[100px]",
  },
  {
    href: "/services/web-design-development",
    title: "Web Design & Development",
    image: "group-31-c2601.webp",
    object: "group-70-391b0.svg",
    label: "Solutions",
    frame: "#a0325a",
    labelBg: "#c0ecbf",
    labelColor: "#2d7864",
    titleBg: "#a0325a",
    titleColor: "white",
    wrapper:
      "absolute z-1 -mr-[600px] -mb-[85px] rotate-[22deg] scale-70 hover:z-9 hover:mb-0 hover:rotate-12 hover:scale-100 max-tab:static max-tab:mr-0 max-tab:mb-0 max-tab:rotate-none max-tab:scale-100 max-tab:hover:rotate-none",
    objectPos: "max-tab:max-w-[120px] max-mobl:max-w-[100px]",
  },
  {
    href: "/services/content-marketing",
    title: "Content Marketing",
    image: "group-42-f965a.webp",
    object: "group-70-391b0.svg",
    label: "Engagement",
    frame: "#f0befa",
    labelBg: "#a0325a",
    labelColor: "#c0ecbf",
    titleBg: "#f0befa",
    titleColor: "#3b001b",
    wrapper:
      "absolute z-2 -ml-[400px] -mb-[50px] rotate-[-12deg] scale-80 hover:z-9 hover:mb-0 hover:scale-100 max-tab:static max-tab:ml-0 max-tab:mb-0 max-tab:rotate-none max-tab:scale-100",
    objectPos: "max-tab:max-w-[120px] max-mobl:max-w-[100px]",
  },
  {
    href: "/services/digital-agency-design",
    title: "Digital Agency Design",
    wide: true,
    image: "frame-38-3-53d96.webp",
    object: "group-72-3f9dd.svg",
    label: "Professional",
    frame: "#f26c17",
    labelBg: "#82a0ff",
    labelColor: "white",
    titleBg: "#f26c17",
    titleColor: "white",
    wrapper:
      "absolute z-1 -ml-[600px] -mb-[85px] rotate-[-22deg] scale-70 hover:z-9 hover:mb-0 hover:rotate-[-12deg] hover:scale-100 max-tab:static max-tab:ml-0 max-tab:mb-0 max-tab:rotate-none max-tab:scale-100 max-tab:hover:rotate-none",
    objectPos: "max-tab:max-w-[200px] max-mobl:max-w-[150px]",
  },
];

function ServiceCard({ c, hoverReveal }: { c: Card; hoverReveal: boolean }) {
  // Cards 2-5 only show their sticker, doodle and title while hovered (desktop).
  const reveal = hoverReveal && "transition-opacity duration-300 ease-out-quad tab:opacity-0 tab:group-hover:opacity-100";
  return (
    <Link href={c.href} className="group relative flex max-w-[520px] flex-col items-center">
      <div
        className="relative w-full border-[16px] max-tab:border-[10px] max-mobl:border-8"
        style={{ borderColor: c.frame }}
      >
        <img src={img(c.image)} alt="" loading="lazy" className="h-full w-full object-cover" />
        <div className="pointer-events-none absolute inset-0 h-full w-full bg-[#00000026]" />
        <div
          className={cn(
            "absolute top-5 -right-[55px] z-2 flex rotate-[-11deg] items-center justify-center px-10 py-[22px] text-b1 [clip-path:url(#clip-sticker)] max-tab:-right-[30px] max-mobl:-right-5 max-mobl:px-[30px] max-mobl:py-[15px]",
            reveal,
          )}
          style={{ backgroundColor: c.labelBg }}
        >
          <p className="font-heading text-b1 font-normal tracking-l uppercase" style={{ color: c.labelColor }}>
            {c.label}
          </p>
        </div>
        <img
          src={img(c.object)}
          alt=""
          className={cn(
            "absolute bottom-[140px] -left-10 z-2 rotate-[-12deg] max-tab:bottom-[100px] max-tab:-left-5 max-mobl:bottom-[60px]",
            c.objectPos,
            reveal,
          )}
        />
      </div>
      <div
        className={cn(
          "absolute -bottom-[25px] -mb-8 flex items-center justify-center px-[60px] py-[22px] text-b1 [clip-path:url(#clip-sticker)] max-tab:px-[30px] max-mobl:-mb-[15px] max-mobl:py-[15px]",
          reveal,
        )}
        style={{ backgroundColor: c.titleBg }}
      >
        <p
          className={cn(
            "text-center font-heading text-h4 leading-3xl font-normal tracking-m uppercase max-tab:text-b2",
            c.wide ? "max-w-[250px] max-tab:max-w-[212px] max-mobl:max-w-[200px]" : "max-w-[212px]",
          )}
          style={{ color: c.titleColor }}
        >
          {c.title}
        </p>
      </div>
    </Link>
  );
}

export default function Services() {
  return (
    <section className="overflow-hidden px-p2 pt-p7 pb-p9">
      <div className="mx-auto w-full max-w-[1232px]">
        <div
          data-reveal
          className="relative flex flex-row items-end justify-center opacity-0 transition-opacity duration-[1500ms] ease-out-quad inview:opacity-100 max-tab:grid max-tab:grid-cols-2 max-tab:gap-x-g10 max-tab:gap-y-g13 max-mob:grid-cols-1"
        >
          {cards.map((c, i) => (
            <div
              key={c.href}
              className={cn(
                "w-[42%] max-w-[520px] transition-all duration-300 ease-in-out max-tab:w-full",
                c.wrapper,
              )}
            >
              <ServiceCard c={c} hoverReveal={i > 0} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
