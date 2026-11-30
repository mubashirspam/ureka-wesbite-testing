import { cn } from "@/lib/cn";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import SectionLabel from "../ui/SectionLabel";
import Split from "../ui/Split";

const stats = [
  { value: "280+", label: "Successful Projects", bg: "bg-c7", light: false },
  { value: "50+", label: "Global Clients", bg: "bg-c9", light: false },
  { value: "7+", label: "Years of Excellence", bg: "bg-c3", light: false },
  { value: "15", label: "Creative Specialists", bg: "bg-c4", light: true },
  { value: "25+", label: "Industries Served", bg: "bg-n4", light: true },
  { value: "98%", label: "Repeat Clients", bg: "bg-c1", light: true },
];

export default function Counters() {
  return (
    <section className="px-p2 pt-p11 pb-p7">
      <div className="mx-auto w-full max-w-[1232px]">
        <div className="relative flex flex-col gap-g11">
          <div className="relative mx-auto flex max-w-[650px] flex-col items-center gap-g5 text-center max-tab:static">
            <SectionLabel
              white
              className="absolute -top-[46px] ml-[100px] rotate-[-11deg] bg-c2 max-mobl:static max-mobl:ml-0 max-mobl:rotate-none"
            >
              Stats
            </SectionLabel>
            <h2 data-reveal className="group/split">
              <Split text="background & EXPERTISE" />
            </h2>
          </div>

          <div
            data-reveal
            className="grid grid-cols-4 place-items-center gap-0 opacity-0 transition-opacity duration-[1500ms] ease-out-quad inview:opacity-100 max-tab:grid-cols-3 max-mobl:grid-cols-2"
          >
            <Badge className="relative max-w-[206px] max-tab:max-w-[170px] max-mobl:max-w-[80%]" />
            {stats.map((s) => (
              <div
                key={s.label}
                className={cn(
                  "flex h-full w-full flex-col items-center rounded-[20px] px-p2 py-p7 text-center",
                  s.bg,
                )}
              >
                <p
                  className={cn(
                    "font-heading text-h3 leading-2xl font-normal uppercase",
                    s.light ? "text-n1" : "text-n4",
                  )}
                >
                  {s.value}
                </p>
                <p
                  className={cn(
                    "font-body text-b3 leading-m font-bold",
                    s.light ? "text-n1" : "text-n4",
                  )}
                >
                  {s.label}
                </p>
              </div>
            ))}
            <div className="flex h-full w-full items-end px-p2 pb-p2">
              <Button href="/services" variant="linkOrange">
                View All Services
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
